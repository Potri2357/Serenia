import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, HeartHandshake, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Dr. Merlet Mershisha",
  description:
    "Meet Dr. Merlet Mershisha, founder of Serenia Reiki Healing Centre (founded in 2026) and Certified Usui Shiki Ryoho Reiki Master Teacher in Adyar, Chennai.",
};

export default function AboutPage() {
  return (
    <div className="container-serenia py-12 sm:py-16 space-y-20">
      <section className="grid gap-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl text-ink">
            A calm, grounded space to pause and breathe.
          </h1>
          <p className="text-lg leading-relaxed text-muted">
            Serenia Reiki Healing Centre was founded in 2026 in Adyar, Chennai by Dr. Merlet Mershisha. The centre was created for people who wanted the restorative stillness of Reiki without theatrics, dogma, or rushed appointments.
          </p>
          <p className="text-base leading-relaxed text-muted">
            Trained in the traditional Usui Shiki Ryoho lineage and certified in trauma-informed somatic grounding, Dr. Merlet Mershisha works with working professionals, caregivers, new mothers, and global distance clients seeking steadier sleep and nervous-system ease.
          </p>
          <div className="pt-2">
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
            >
              Book a session with Dr. Merlet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[3/4] max-w-md mx-auto overflow-hidden rounded-[24px] border border-border bg-peach/30 shadow-[var(--shadow-card)]">
            <Image
              src="/images/healer-anaya.jpg"
              alt="Dr. Merlet Mershisha seated in her sunlit Chennai studio"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Award,
            title: "Usui Shiki Ryoho Lineage",
            body: "Attuned through a verified 6th-generation Usui lineage in India and Japan, honouring both traditional precepts and modern ethics.",
          },
          {
            icon: HeartHandshake,
            title: "Trauma-Informed Care",
            body: "Consent-led touch or non-touch sessions. You stay fully clothed, set the pace, and may pause or speak at any moment.",
          },
          {
            icon: Sparkles,
            title: "Complementary Clarity",
            body: "Reiki sits warmly alongside therapy, physiotherapy, and medical care—supporting rest without ever making clinical claims.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-[24px] border border-border bg-surface p-7 shadow-[var(--shadow-soft)] space-y-3"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-lavender-soft text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl text-ink">{item.title}</h2>
              <p className="text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          );
        })}
      </section>

      <section className="rounded-[24px] border border-border bg-surface p-8 sm:p-12 grid gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-3xl text-ink">Inside the Adyar Healing Centre</h2>
          <p className="text-base leading-relaxed text-muted">
            Tucked onto a quiet tree-lined lane in Gandhi Nagar, Adyar, our room is filled with natural morning light, organic cotton linens, brass singing bowls, and warm herbal tea. Only one client is scheduled at a time, with 15-minute buffers between visits so you never feel rushed out the door.
          </p>
          <Link
            href="/gallery"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            View centre gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-border">
            <Image
              src="/images/hero-sanctuary.jpg"
              alt="Adyar Reiki treatment room"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
