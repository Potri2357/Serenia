"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Globe2, MapPin } from "lucide-react";
import type { Service } from "@/lib/content";
import { cn, formatCurrency } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function SessionsExplorer({ services }: { services: Service[] }) {
  const { t } = useLanguage();
  const [modeFilter, setModeFilter] = useState<"all" | "in_person" | "distance">("all");

  const filtered = services.filter((s) => {
    if (modeFilter === "all") return true;
    return s.mode === "both" || s.mode === modeFilter;
  });

  return (
    <div className="space-y-16">
      {/* Mode Filter */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter sessions by mode">
        {[
          { key: "all", label: "All Sessions" },
          { key: "in_person", label: t.common.inPerson },
          { key: "distance", label: t.common.distance },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setModeFilter(tab.key as typeof modeFilter)}
            aria-pressed={modeFilter === tab.key}
            className={cn(
              "min-h-[44px] rounded-full px-5 py-2 text-sm font-medium transition-colors",
              modeFilter === tab.key
                ? "bg-primary text-white"
                : "border border-border bg-surface text-ink hover:bg-lavender-soft"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid gap-8 md:grid-cols-2">
        {filtered.map((service) => (
          <article
            key={service.id}
            className="flex flex-col sm:flex-row overflow-hidden rounded-[24px] border border-border bg-surface shadow-[var(--shadow-soft)]"
          >
            <div className="relative sm:w-2/5 aspect-[4/3] sm:aspect-auto bg-lavender-soft">
              <Image
                src={service.image}
                alt={service.name}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted mb-3">
                  <span className="inline-flex items-center gap-1 text-primary">
                    {service.mode === "distance" ? (
                      <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {service.mode === "both"
                      ? t.common.bothModes
                      : service.mode === "in_person"
                      ? t.common.inPerson
                      : t.common.distance}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {service.durationMinutes} {t.common.minutes}
                  </span>
                </div>
                <h2 className="font-display text-2xl text-ink mb-2">
                  <Link href={`/sessions/${service.slug}`} className="hover:text-primary">
                    {service.name}
                  </Link>
                </h2>
                <p className="text-sm leading-relaxed text-muted">{service.tagline}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between gap-3">
                <div className="tabular-nums">
                  <span className="text-lg font-semibold text-ink">
                    {formatCurrency(service.priceInr, "INR")}
                  </span>
                  <span className="ml-1.5 text-xs text-muted">
                    ({formatCurrency(service.priceUsd, "USD")})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/sessions/${service.slug}`}
                    className="inline-flex min-h-[40px] items-center rounded-full border border-border px-4 text-xs font-semibold text-ink hover:bg-lavender-soft"
                  >
                    Details
                  </Link>
                  <Link
                    href={`/book?service=${service.slug}`}
                    className="inline-flex min-h-[40px] items-center rounded-full bg-primary px-4 text-xs font-semibold text-white hover:bg-primary-hover"
                  >
                    {t.common.bookNow}
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Comparison Table */}
      <div className="rounded-[24px] border border-border bg-surface p-6 sm:p-8 overflow-x-auto">
        <h2 className="font-display text-2xl text-ink mb-6">Compare sessions at a glance</h2>
        <table className="w-full min-w-[600px] text-left border-collapse">
          <caption className="visually-hidden">
            Comparison of Serenia Reiki session durations, modes, and fees
          </caption>
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
              <th scope="col" className="pb-3 pr-4 font-semibold">Session</th>
              <th scope="col" className="pb-3 px-4 font-semibold">Mode</th>
              <th scope="col" className="pb-3 px-4 font-semibold">Duration</th>
              <th scope="col" className="pb-3 px-4 font-semibold">Fee (INR / USD)</th>
              <th scope="col" className="pb-3 pl-4 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-sm">
            {services.map((s) => (
              <tr key={s.id}>
                <th scope="row" className="py-4 pr-4 font-semibold text-ink">
                  <Link href={`/sessions/${s.slug}`} className="hover:text-primary">
                    {s.name}
                  </Link>
                </th>
                <td className="py-4 px-4 text-muted">
                  {s.mode === "both"
                    ? "In-person & Distance"
                    : s.mode === "in_person"
                    ? "In-person (Chennai)"
                    : "Distance (Online)"}
                </td>
                <td className="py-4 px-4 tabular-nums text-ink">{s.durationMinutes} mins</td>
                <td className="py-4 px-4 tabular-nums text-ink">
                  {formatCurrency(s.priceInr, "INR")} / {formatCurrency(s.priceUsd, "USD")}
                </td>
                <td className="py-4 pl-4 text-right">
                  <Link
                    href={`/book?service=${s.slug}`}
                    className="inline-flex min-h-[36px] items-center rounded-full bg-lavender-soft px-4 text-xs font-semibold text-primary hover:bg-lavender"
                  >
                    Request
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
