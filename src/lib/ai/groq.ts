import "server-only";

// Groq's API is OpenAI-compatible, so plain fetch is enough; no SDK needed.
const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

export const groqConfigured = () => Boolean(process.env.GROQ_API_KEY);
export const groqModel = () => process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export async function groqChat(messages: ChatMessage[], opts: { stream?: boolean; json?: boolean; signal?: AbortSignal } = {}) {
  return fetch(ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: groqModel(),
      messages,
      temperature: 0.4,
      max_tokens: 1200,
      stream: opts.stream ?? false,
      ...(opts.json ? { response_format: { type: "json_object" } } : {}),
    }),
    signal: opts.signal,
  });
}

/** Turn Groq's server-sent events into a plain text stream of the reply. */
export function sseToText(body: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const data = line.replace(/^data:\s*/, "").trim();
          if (!data || data === "[DONE]" || !line.startsWith("data:")) continue;
          try {
            const text = JSON.parse(data).choices?.[0]?.delta?.content;
            if (text) controller.enqueue(encoder.encode(text));
          } catch {
            // Ignore keep-alive or partial lines.
          }
        }
      },
    }),
  );
}
