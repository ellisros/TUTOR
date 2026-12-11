"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "./auth-provider";
import { BookIcon, CardsIcon, ChartIcon, GridIcon, HomeIcon, SparkIcon, TestIcon, UserIcon } from "./icons";
import { useI18n } from "@/lib/i18n/client";
import { LOCALE_COOKIE } from "@/lib/i18n/config";

const NAV = [
  { href: "", key: "home", Icon: HomeIcon },
  { href: "/learn", key: "learn", Icon: BookIcon },
  { href: "/flashcards", key: "flashcards", Icon: CardsIcon },
  { href: "/tests", key: "tests", Icon: TestIcon },
  { href: "/tutor", key: "tutor", Icon: SparkIcon },
  { href: "/progress", key: "progress", Icon: ChartIcon },
  { href: "/subjects", key: "subjects", Icon: GridIcon },
] as const;

function Wordmark() {
  return (
    <span className="marker font-display text-3xl text-ink">tutor</span>
  );
}

function LanguageSwitch({ className = "" }: { className?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const other = locale === "en" ? "cy" : "en";
  const href = pathname.replace(/^\/(en|cy)(?=\/|$)/, `/${other}`);
  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      // Saved on click, not in the proxy, because link prefetching would otherwise change it.
      onClick={() => (document.cookie = `${LOCALE_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`)}
      aria-label={t.common.switchToLabel}
      className={`chip border-[1.5px] border-ink bg-surface px-3 py-1.5 text-ink hover:bg-sun-soft ${className}`}
    >
      {t.common.switchTo}
    </Link>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const { email } = useAuth();
  const base = `/${locale}`;
  const isActive = (href: string) => (href ? pathname.startsWith(base + href) : pathname === base);

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16rem_1fr]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        {t.nav.skip}
      </a>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh flex-col border-r-[1.5px] border-ink bg-surface/80 px-5 py-7 lg:flex">
        <Link href={base} className="px-3">
          <Wordmark />
        </Link>
        <nav aria-label={t.nav.main} className="mt-9 flex flex-1 flex-col gap-1">
          {NAV.map(({ href, key, Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={key}
                href={base + href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 font-semibold transition-colors ${
                  active ? "marker-block text-ink" : "text-ink-soft hover:bg-surface hover:text-ink"
                }`}
              >
                <Icon className="size-5" />
                {t.nav[key]}
              </Link>
            );
          })}
        </nav>
        <div className="flex flex-col gap-3 border-t border-line pt-5">
          <Link
            href={`${base}/account`}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold ${
              isActive("/account") ? "marker-block text-ink" : "text-ink-soft hover:text-ink"
            }`}
          >
            <UserIcon className="size-5 shrink-0" />
            <span className="truncate">{email ?? t.common.signIn}</span>
          </Link>
          <LanguageSwitch className="self-start" />
        </div>
      </aside>

      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b-[1.5px] border-ink bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
        <Link href={base}>
          <Wordmark />
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`${base}/progress`} aria-label={t.nav.progress} className="rounded-full p-2 text-ink-soft hover:text-ink">
            <ChartIcon />
          </Link>
          <Link href={`${base}/subjects`} aria-label={t.nav.subjects} className="rounded-full p-2 text-ink-soft hover:text-ink">
            <GridIcon />
          </Link>
          <Link href={`${base}/account`} aria-label={t.nav.account} className="rounded-full p-2 text-ink-soft hover:text-ink">
            <UserIcon />
          </Link>
          <LanguageSwitch />
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-5xl px-4 pb-28 pt-6 sm:px-8 lg:pb-16 lg:pt-12">
        {children}
      </main>

      {/* Mobile tab bar */}
      <nav aria-label={t.nav.main} className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t-[1.5px] border-ink bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        {NAV.slice(0, 5).map(({ href, key, Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={key}
              href={base + href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 py-2 text-[0.7rem] font-semibold ${active ? "text-ink" : "text-ink-soft"}`}
            >
              <span className={`rounded-md px-3 py-0.5 ${active ? "marker-block" : ""}`}>
                <Icon className="size-6" />
              </span>
              <span className="max-w-full truncate px-1">{t.nav[key]}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        {intro && <p className="mt-2 text-ink-soft">{intro}</p>}
      </div>
      {children}
    </div>
  );
}
