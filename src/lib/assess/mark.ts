import type { Answer, AnswerFor, Question } from "@/lib/content/types";

/** Parse a typed number, allowing commas, spaces, a leading × and a trailing unit or %. */
export function parseNumber(input: string): number | null {
  const cleaned = input.trim().replace(/^[×x]\s*/i, "").replace(/[,\s]/g, "").replace(/[−–]/g, "-");
  const match = cleaned.match(/^[-+]?\d*\.?\d+(e[-+]?\d+)?/i);
  return match ? Number(match[0]) : null;
}

/** Marks scored for an answer. Missing answers score 0. */
export function mark(q: Question, answer: Answer | undefined): number {
  if (answer === undefined) return 0;
  switch (q.kind) {
    case "mcq":
      return answer === q.answer ? q.marks : 0;
    case "multi": {
      // One mark per correct choice, minus one per wrong choice, so ticking everything scores nothing.
      const picked = answer as AnswerFor<"multi">;
      const right = picked.filter((id) => q.answers.includes(id)).length;
      const wrong = picked.length - right;
      return Math.max(0, Math.min(q.marks, right - wrong));
    }
    case "match": {
      const chosen = answer as AnswerFor<"match">;
      const right = q.pairs.filter((p) => chosen[p.id] === p.id).length;
      return Math.round((right / q.pairs.length) * q.marks);
    }
    case "order": {
      const order = answer as AnswerFor<"order">;
      if (order.every((id, i) => q.items[i]?.id === id) && order.length === q.items.length) return q.marks;
      const inPlace = order.filter((id, i) => q.items[i]?.id === id).length;
      // Partial credit only when most items are placed correctly.
      return inPlace >= q.items.length - 2 && q.marks > 1 ? q.marks - 1 : 0;
    }
    case "numeric": {
      const value = parseNumber(answer as AnswerFor<"numeric">);
      return value !== null && Math.abs(value - q.answer) <= q.tolerance + 1e-9 ? q.marks : 0;
    }
    case "written": {
      const { text, ticked } = answer as AnswerFor<"written">;
      // Self-marking only counts if something was written.
      return text.trim() ? Math.min(q.marks, new Set(ticked).size) : 0;
    }
  }
}

export function isAnswered(q: Question, answer: Answer | undefined): boolean {
  if (answer === undefined) return false;
  switch (q.kind) {
    case "mcq":
      return answer !== "";
    case "multi":
      return (answer as string[]).length > 0;
    case "match":
      return Object.keys(answer as object).length === q.pairs.length;
    case "order":
      return true;
    case "numeric":
      return parseNumber(answer as string) !== null;
    case "written":
      return (answer as AnswerFor<"written">).text.trim().length > 0;
  }
}
