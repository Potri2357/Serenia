import type { Metadata } from "next";
import Link from "next/link";
import { getFaqGroups } from "@/lib/content";
import { FaqAccordion } from "@/components/site/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about Usui Reiki sessions, distance healing, attire, payments, and cancellation policy.",
};

export default function FaqPage() {
  const groups = getFaqGroups();

  return (
    <div className="container-serenia py-12 sm:py-16 space-y-14 max-w-4xl">
      <div className="space-y-4">
        <h1 className="font-display text-4xl sm:text-5xl text-ink">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          Everything you might want to know before booking your first session or joining a class.
        </p>
      </div>

      <div className="space-y-12">
        {groups.map((group) => (
          <section key={group.group} className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl text-ink">
              {group.group}
            </h2>
            <FaqAccordion
              items={group.items}
              idPrefix={group.group.toLowerCase().replace(/\s+/g, "-")}
            />
          </section>
        ))}
      </div>

      <div className="rounded-[24px] border border-border bg-lavender-soft/60 p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl text-ink">Still have a question?</h2>
          <p className="text-sm text-muted">Write to Dr. Merlet directly or message on WhatsApp.</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-primary-hover"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
