"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/lib/content";
import { cn } from "@/lib/utils";

export function StoriesList({ testimonials }: { testimonials: Testimonial[] }) {
  const [filter, setFilter] = useState<"all" | "in_person" | "distance">("all");
  const visible = testimonials.filter((t) =>
    filter === "all" ? true : t.mode === filter
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stories">
        {[
          { key: "all", label: "All Stories" },
          { key: "in_person", label: "In-person · Chennai" },
          { key: "distance", label: "Distance Sessions" },
        ].map((btn) => (
          <button
            key={btn.key}
            type="button"
            onClick={() => setFilter(btn.key as typeof filter)}
            aria-pressed={filter === btn.key}
            className={cn(
              "min-h-[44px] rounded-full px-5 py-2 text-sm font-medium transition-colors",
              filter === btn.key
                ? "bg-primary text-white"
                : "border border-border bg-surface text-ink hover:bg-lavender-soft"
            )}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <blockquote
            key={item.id}
            className="flex flex-col justify-between rounded-[24px] border border-border bg-surface p-7 shadow-[var(--shadow-soft)]"
          >
            <div>
              <Quote className="h-6 w-6 text-lavender mb-4" aria-hidden="true" />
              <p className="text-base leading-relaxed text-ink">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
            <footer className="mt-6 pt-4 border-t border-border">
              <p className="font-semibold text-ink text-sm">{item.name}</p>
              <p className="text-xs text-muted mt-0.5">
                {item.location} · {item.sessionType}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
