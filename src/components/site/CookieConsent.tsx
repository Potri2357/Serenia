"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

export function CookieConsent() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getAnalyticsConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const choose = (choice: "accepted" | "declined") => {
    setAnalyticsConsent(choice);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-5 left-5 right-5 sm:right-auto sm:max-w-md z-40 rounded-[20px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]"
    >
      <p className="text-sm leading-relaxed text-ink">
        {t.common.cookieText}{" "}
        <Link href="/legal/privacy" className="text-primary underline">
          Privacy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="min-h-[40px] rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          {t.common.cookieAccept}
        </button>
        <button
          type="button"
          onClick={() => choose("declined")}
          className="min-h-[40px] rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-ink hover:bg-lavender-soft transition-colors"
        >
          {t.common.cookieDecline}
        </button>
      </div>
    </aside>
  );
}
