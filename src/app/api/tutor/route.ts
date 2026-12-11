import { NextResponse, type NextRequest } from "next/server";
import { groqChat, sseToText, type ChatMessage } from "@/lib/ai/groq";
import { aiGuard } from "@/lib/ai/guard";
import { boardById, qualificationById, subjectById } from "@/lib/content/catalogue";
import { lessonById, lessonPlainText } from "@/lib/content";
import { hasLocale, type Locale } from "@/lib/i18n/config";

const MAX_MESSAGES = 20;
const MAX_CHARS = 4000;

function systemPrompt(locale: Locale, lessonId?: string) {
  const lesson = lessonId ? lessonById.get(lessonId) : undefined;
  const language =
    locale === "cy"
      ? "Reply in Welsh. Use the Welsh scientific terms used in WJEC/CBAC materials, and give the English term in brackets the first time you use a technical word."
      : "Reply in British English.";
  const specs = lesson?.specRefs
    .map((r) => {
      const q = qualificationById.get(r.qualificationId);
      return q ? `${boardById.get(q.boardId)?.name.en} GCSE ${subjectById.get(q.subjectId)?.name.en}, spec point ${r.ref}` : null;
    })
    .filter(Boolean)
    .join("; ");

  return [
    "You are the study tutor inside TUTOR, a revision platform for UK secondary school students working towards GCSEs and similar qualifications.",
    language,
    "Explain clearly at GCSE level. Keep replies short: a few short paragraphs, a worked example when it helps, no filler and no em dashes.",
    "When a student gets something wrong, explain the misconception kindly and specifically.",
    "If you write a practice question, start it with the line 'Practice question (AI-written, not from an exam paper)' and give a short mark scheme after it.",
    "Never claim that a question comes from an official exam paper or that you know what will be in a real exam.",
    "If you are unsure of a fact, say so rather than guessing.",
    lesson
      ? `Base your answers on this TUTOR lesson, which has been checked against the specification. If the student asks about something it doesn't cover, say that and answer briefly from general GCSE knowledge.\nSpecification: ${specs}\n\n${lessonPlainText(lesson, locale)}`
      : "No lesson is selected. Answer from general GCSE knowledge and suggest the student opens the relevant lesson for checked notes.",
  ].join("\n\n");
}

export async function POST(request: NextRequest) {
  const blocked = await aiGuard();
  if (blocked) return blocked;

  let body: { messages?: unknown; locale?: unknown; lessonId?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const locale = typeof body.locale === "string" && hasLocale(body.locale) ? body.locale : "en";
  const lessonId = typeof body.lessonId === "string" ? body.lessonId : undefined;
  const messages = Array.isArray(body.messages) ? body.messages : [];
  const valid =
    messages.length > 0 &&
    messages.length <= MAX_MESSAGES &&
    messages.every(
      (m): m is ChatMessage =>
        !!m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.length > 0 &&
        m.content.length <= MAX_CHARS,
    );
  if (!valid) return NextResponse.json({ error: "bad_request" }, { status: 400 });

  const upstream = await groqChat(
    [{ role: "system", content: systemPrompt(locale, lessonId) }, ...(messages as ChatMessage[])],
    { stream: true, signal: request.signal },
  );
  if (!upstream.ok || !upstream.body) {
    console.error("Groq error", upstream.status, await upstream.text().catch(() => ""));
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
  return new Response(sseToText(upstream.body), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
