"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { PageHeader } from "@/components/shell";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";
import { getBrowserClient } from "@/lib/supabase/client";

export function AccountView() {
  const { locale, t } = useI18n();
  const { configured, email, status, signOut } = useAuth();
  const params = useSearchParams();
  const [address, setAddress] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(params.get("error") ? "error" : "idle");

  async function sendLink(e: React.FormEvent) {
    e.preventDefault();
    const db = getBrowserClient();
    if (!db) return;
    setState("sending");
    const { error } = await db.auth.signInWithOtp({
      email: address.trim(),
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?lang=${locale}` },
    });
    setState(error ? "error" : "sent");
  }

  return (
    <div className="max-w-xl">
      <PageHeader title={t.account.title} intro={configured && !email ? t.account.intro : undefined} />

      {!configured && <p className="card p-5 text-ink-soft">{t.account.notConfigured}</p>}

      {configured && email && (
        <div className="card space-y-4 p-6">
          <p className="font-semibold">{fmt(t.account.signedInAs, { email })}</p>
          {status === "synced" && <p className="chip bg-good-soft text-good">{t.account.synced}</p>}
          {status === "syncing" && <p className="text-ink-soft">{t.common.loading}</p>}
          {status === "error" && <p className="rounded-2xl bg-bad-soft px-4 py-3 text-bad">{t.account.syncError}</p>}
          <button type="button" className="btn btn-ghost" onClick={signOut}>
            {t.common.signOut}
          </button>
        </div>
      )}

      {configured && !email && (
        <>
          <p className="mb-4 rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-ink-soft">{t.account.localOnly}</p>
          <form onSubmit={sendLink} className="card space-y-4 p-6">
            <label className="block">
              <span className="mb-1.5 block font-semibold">{t.account.email}</span>
              <input type="email" required autoComplete="email" value={address} onChange={(e) => setAddress(e.target.value)} className="field" />
            </label>
            <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
              {state === "sending" ? t.common.loading : t.account.sendLink}
            </button>
            <div aria-live="polite">
              {state === "sent" && <p className="rounded-2xl bg-good-soft px-4 py-3 text-good">{t.account.linkSent}</p>}
              {state === "error" && <p className="rounded-2xl bg-bad-soft px-4 py-3 text-bad">{t.account.error}</p>}
            </div>
          </form>
        </>
      )}
    </div>
  );
}
