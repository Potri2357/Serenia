"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

export function NewsletterForm() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please enter a valid email address.");
        return;
      }
      trackEvent("newsletter_signup");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMsg("Unable to subscribe right now.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="inline-flex items-center gap-2.5 rounded-2xl bg-mint/60 px-5 py-3.5 text-sm font-medium text-ink"
      >
        <CheckCircle2 className="h-5 w-5 text-success shrink-0" aria-hidden="true" />
        <span>{t.home.newsletterSuccess}</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md" noValidate>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="visually-hidden">
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder={t.home.newsletterPlaceholder}
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? "newsletter-error" : undefined}
            className="w-full min-h-[48px] rounded-[14px] border border-border bg-surface px-4 text-base text-ink placeholder:text-muted/70"
          />
        </div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="min-h-[48px] rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors disabled:opacity-60"
        >
          {t.home.newsletterButton}
        </button>
      </div>
      {status === "error" && (
        <p id="newsletter-error" role="alert" className="mt-2 text-sm text-danger">
          {errorMsg}
        </p>
      )}
    </form>
  );
}
