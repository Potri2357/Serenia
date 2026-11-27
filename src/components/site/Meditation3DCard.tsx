"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

export function Meditation3DCard() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative py-4"
      style={{ perspective: "1100px" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Ambient glowing aura behind card */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-full bg-gradient-to-tr from-lavender/50 via-peach/40 to-mint/45 blur-3xl opacity-75 pointer-events-none"
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative mx-auto max-w-md rounded-[28px] glass-panel p-4 sm:p-5"
      >
        <div
          className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-lavender-soft"
          style={{ transform: "translateZ(22px)" }}
        >
          <Image
            src="/images/meditation-lotus.jpg"
            alt="Serene woman meditating in lotus posture in warm morning sunlight"
            fill
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
          />
        </div>

        {/* Floating 3D glass overlay */}
        <div
          style={{ transform: "translateZ(42px)" }}
          className="mt-4 flex items-center justify-between gap-3 rounded-2xl glass-soft px-4 py-3"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink truncate">
                Stillness in Motion
              </p>
              <p className="text-xs text-muted truncate">
                Move cursor or tilt to explore depth
              </p>
            </div>
          </div>
          <Link
            href="/book"
            aria-label="Book a meditative Reiki session"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white hover:bg-primary-hover transition-colors"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
