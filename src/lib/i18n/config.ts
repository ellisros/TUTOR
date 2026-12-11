export const locales = ["en", "cy"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "tutor-locale";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A value that exists in every supported language. */
export type L<T = string> = Record<Locale, T>;

/** Replace {name} placeholders in a message. */
export function fmt(message: string, vars: Record<string, string | number>) {
  return message.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? `{${key}}`));
}
