import type { L } from "@/lib/i18n/config";
import type { Option } from "@/lib/content/types";

/** Short builders for bilingual content. */
export const t = (en: string, cy: string): L => ({ en, cy });
export const opts = (...list: [string, string, string][]): Option[] => list.map(([id, en, cy]) => ({ id, text: { en, cy } }));
/** Spec references for the same content on several boards, where the content is set nationally. */
export const refs = (subject: string, boards: string[], ref: string) =>
  boards.map((b) => ({ qualificationId: `${b}-gcse-${subject}`, ref }));
