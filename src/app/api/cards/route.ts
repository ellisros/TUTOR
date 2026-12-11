import { NextResponse, type NextRequest } from "next/server";
import { groqChat } from "@/lib/ai/groq";
import { aiGuard } from "@/lib/ai/guard";
import { hasLocale } from "@/lib/i18n/config";

const MAX_INPUT = 12000;
const MAX_CARDS = 40;

// Suggest flashcards from a student's own notes. The student reviews every card before saving.
export async function POST(request: NextRequest) {
  const blocked = await aiGuard();
  if (blocked) return blocked;

  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const locale = typeof body?.locale === "string" && hasLocale(body.locale) ? body.locale : "en";
  if (!text || text.length > MAX_INPUT) return NextResponse.json({ error: "bad_request" }, { status: 400 });

  const res = await groqChat(
    [
      {
        role: "system",
        content: [
          "You turn a GCSE student's revision notes into flashcards.",
          `Write the cards in ${locale === "cy" ? "Welsh" : "British English"}.`,
          "Only use facts stated in the notes. Do not add facts that are not there.",
          `Make at most ${MAX_CARDS} cards. Front: a term or a short question. Back: a concise answer of one or two sentences.`,
          'Return JSON only, in the form {"cards":[{"front":"...","back":"..."}]}.',
        ].join("\n"),
      },
      { role: "user", content: text },
    ],
    { json: true, signal: request.signal },
  );
  if (!res.ok) {
    console.error("Groq error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }

  try {
    const content = (await res.json()).choices[0].message.content;
    const cards = (JSON.parse(content).cards as unknown[])
      .filter((c): c is { front: string; back: string } => !!c && typeof (c as never)["front"] === "string" && typeof (c as never)["back"] === "string")
      .map((c) => ({ front: c.front.trim().slice(0, 500), back: c.back.trim().slice(0, 1500) }))
      .filter((c) => c.front && c.back)
      .slice(0, MAX_CARDS);
    return NextResponse.json({ cards });
  } catch {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
