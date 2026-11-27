"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function ContactForm({ defaultTopic = "" }: { defaultTopic?: string }) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(defaultTopic || "General Session Enquiry");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please check your entries.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Unable to send message right now.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-[24px] border border-border bg-mint/45 p-8 space-y-3"
      >
        <div className="flex items-center gap-3 text-success">
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-2xl text-ink">{t.contact.successTitle}</h2>
        </div>
        <p className="text-base text-ink/85">{t.contact.successBody}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="mt-2 inline-flex min-h-[40px] items-center rounded-full border border-border bg-surface px-5 text-sm font-medium text-ink hover:bg-lavender-soft"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] border border-border bg-surface p-6 sm:p-8 shadow-[var(--shadow-soft)] space-y-5"
      noValidate
    >
      {/* Honeypot */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave blank</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
          {t.contact.nameLabel} <span aria-hidden="true" className="text-danger">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full min-h-[48px] rounded-[14px] border border-border bg-background px-4 text-base text-ink"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
            {t.contact.emailLabel} <span aria-hidden="true" className="text-danger">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-h-[48px] rounded-[14px] border border-border bg-background px-4 text-base text-ink"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="block text-sm font-medium text-ink">
            {t.contact.phoneLabel}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-[48px] rounded-[14px] border border-border bg-background px-4 text-base text-ink"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="block text-sm font-medium text-ink">
          {t.contact.subjectLabel} <span aria-hidden="true" className="text-danger">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full min-h-[48px] rounded-[14px] border border-border bg-background px-4 text-base text-ink"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
          {t.contact.messageLabel} <span aria-hidden="true" className="text-danger">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-[14px] border border-border bg-background p-4 text-base text-ink"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl bg-rose/40 px-4 py-3 text-sm text-danger">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="min-h-[48px] w-full sm:w-auto rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : t.contact.sendButton}
      </button>
    </form>
  );
}
