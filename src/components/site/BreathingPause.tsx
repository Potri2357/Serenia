"use client";

import { useEffect, useState } from "react";
import { Pause, Play, Wind } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

type Phase = "ready" | "inhale" | "hold" | "exhale";

export function BreathingPause() {
  const { t } = useLanguage();
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<Phase>("ready");

  useEffect(() => {
    if (!running) {
      setPhase("ready");
      return;
    }

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const runCycle = () => {
      if (cancelled) return;
      setPhase("inhale");
      timer = setTimeout(() => {
        if (cancelled) return;
        setPhase("hold");
        timer = setTimeout(() => {
          if (cancelled) return;
          setPhase("exhale");
          timer = setTimeout(() => {
            if (!cancelled) runCycle();
          }, 6000);
        }, 4000);
      }, 4000);
    };

    runCycle();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [running]);

  return (
    <div className="rounded-[24px] border border-border bg-surface p-8 sm:p-10 shadow-[var(--shadow-soft)] flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="max-w-lg space-y-3">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
          <Wind className="h-4 w-4" aria-hidden="true" />
          <span>4 · 4 · 6</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl text-ink">
          {t.home.breathTitle}
        </h2>
        <p className="text-base text-muted leading-relaxed">
          {t.home.breathSubtitle}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
          >
            {running ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                {t.home.breathStop}
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                {t.home.breathStart}
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 shrink-0">
        <div className="relative flex h-36 w-36 items-center justify-center">
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 rounded-full bg-lavender/45 transition-transform ease-in-out",
              phase === "inhale" && "scale-100 duration-[4000ms]",
              phase === "hold" && "scale-100 duration-500",
              phase === "exhale" && "scale-75 duration-[6000ms]",
              phase === "ready" && "scale-75 duration-500"
            )}
          />
          <span
            aria-hidden="true"
            className="relative flex h-20 w-20 items-center justify-center rounded-full border border-primary/25 bg-surface shadow-sm"
          >
            <Wind className="h-6 w-6 text-primary" />
          </span>
        </div>
        <p
          role="status"
          aria-live="polite"
          className="text-sm font-medium text-ink text-center min-w-[190px]"
        >
          {t.home.breathPhases[phase]}
        </p>
      </div>
    </div>
  );
}
