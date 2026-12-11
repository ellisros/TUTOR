import type { Locale } from "../config";
import cy from "./cy";
import en, { type Messages } from "./en";

export type { Messages };

const messages: Record<Locale, Messages> = { en, cy };

export const getMessages = (locale: Locale) => messages[locale];
