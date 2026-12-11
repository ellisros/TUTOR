import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { boardById, subjectById } from "./catalogue";
import type { Qualification } from "./types";

/** "GCSE Biology", "TGAU Bioleg", or the qualification's own title for vocational awards. */
export function qualificationTitle(q: Qualification, locale: Locale, t: Messages) {
  return q.title?.[locale] ?? `${t.subjects.kind[q.kind === "gcse-wales" ? "gcse" : q.kind]} ${subjectById.get(q.subjectId)!.name[locale]}`;
}

export const boardName = (q: Qualification, locale: Locale) => boardById.get(q.boardId)!.name[locale];
