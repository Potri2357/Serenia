"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe2,
  HeartHandshake,
  MapPin,
  Moon,
  Quote,
  Sparkles,
  Users,
  Wind,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn, formatCurrency } from "@/lib/utils";
import type { Course, FaqGroup, GalleryItem, Service, Testimonial } from "@/lib/content";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { BreathingPause } from "@/components/site/BreathingPause";
import { ThreeAmbientAura } from "@/components/site/ThreeAmbientAura";
import { ScrollReveal } from "@/components/site/ScrollEffects";
import { Meditation3DCard } from "@/components/site/Meditation3DCard";

interface HomeContentProps {
  services: Service[];
  testimonials: Testimonial[];
  faqGroups: FaqGroup[];
  courses: Course[];
  gallery: GalleryItem[];
}

const SUPPORT_ICONS = [Wind, Moon, Globe2, HeartHandshake];

export function HomeContent({
  services,
  testimonials,
  faqGroups,
  courses,
  gallery,
}: HomeContentProps) {
  const { t } = useLanguage();
  const topFaqs = faqGroups.flatMap((g) => g.items).slice(0, 4);

  const [sessionIdx, setSessionIdx] = useState(0);
  const maxSessionIdx = Math.max(0, services.length - 1);
  const [storyIdx, setStoryIdx] = useState(0);

  return (
    <div className="pb-8 overflow-x-hidden">
      {/* Hero with Three.js Ambient Aura */}
      <section className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 overflow-hidden">
        <ThreeAmbientAura />

        <div className="container-serenia relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0.92, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] text-ink">
                {t.hero.title}
              </h1>
              <p className="max-w-[60ch] text-base sm:text-lg leading-relaxed text-muted">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/book"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-soft)] transition-all hover:bg-primary-hover hover:-translate-y-0.5"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/sessions"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full glass-panel px-6 py-3.5 text-base font-medium text-ink transition-colors hover:bg-lavender-soft"
                >
                  {t.hero.secondaryCta}
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.9, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] glass-panel p-2">
                <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                  <Image
                    src="/images/hero-sanctuary.jpg"
                    alt="Sunlit Serenia Reiki sanctuary room in Adyar, Chennai with linen curtains and treatment table"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Glassmorphic Trust bar */}
          <ul className="mt-12 grid grid-cols-1 gap-3 rounded-[24px] glass-panel p-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.hero.trustItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm font-medium text-ink"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint/70 text-success">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interactive Sessions Carousel */}
      <ScrollReveal>
        <section className="py-14 sm:py-20">
          <div className="container-serenia">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display text-3xl sm:text-[40px] text-ink">
                  {t.home.sessionsTitle}
                </h2>
                <p className="text-base sm:text-lg text-muted">
                  {t.home.sessionsSubtitle}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSessionIdx((i) => (i === 0 ? maxSessionIdx : i - 1))}
                    aria-label={t.common.prevSlide}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full glass-panel text-ink hover:bg-lavender-soft transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSessionIdx((i) => (i === maxSessionIdx ? 0 : i + 1))}
                    aria-label={t.common.nextSlide}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full glass-panel text-ink hover:bg-lavender-soft transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                <Link
                  href="/sessions"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline ml-2"
                >
                  {t.home.viewAllSessions}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${sessionIdx * 100}%)` }}
              >
                {services.map((service) => (
                  <div key={service.id} className="w-full shrink-0 px-0.5">
                    <article className="grid gap-6 md:grid-cols-12 items-center overflow-hidden rounded-[24px] glass-panel">
                      <div className="relative md:col-span-6 aspect-[16/11] h-full bg-lavender-soft">
                        <Image
                          src={service.image}
                          alt={service.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="md:col-span-6 p-5 sm:p-10 space-y-5">
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
                          <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                            {service.mode === "distance" ? (
                              <Globe2 className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <MapPin className="h-4 w-4" aria-hidden="true" />
                            )}
                            {service.mode === "both"
                              ? t.common.bothModes
                              : service.mode === "in_person"
                              ? t.common.inPerson
                              : t.common.distance}
                          </span>
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Clock className="h-4 w-4" aria-hidden="true" />
                            {service.durationMinutes} {t.common.minutes}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl text-ink">
                          <Link href={`/sessions/${service.slug}`} className="hover:text-primary">
                            {service.name}
                          </Link>
                        </h3>
                        <p className="text-base leading-relaxed text-muted">
                          {service.tagline}
                        </p>

                        <ul className="space-y-2 pt-1">
                          {service.benefits.slice(0, 3).map((b) => (
                            <li key={b} className="flex items-start gap-2.5 text-sm text-ink/90">
                              <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
                          <div className="tabular-nums">
                            <span className="text-2xl font-semibold text-ink">
                              {formatCurrency(service.priceInr, "INR")}
                            </span>
                            <span className="ml-2 text-sm text-muted">
                              / {formatCurrency(service.priceUsd, "USD")}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Link
                              href={`/sessions/${service.slug}`}
                              className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface/80 px-5 text-sm font-medium text-ink hover:bg-lavender-soft"
                            >
                              {t.common.learnMore}
                            </Link>
                            <Link
                              href={`/book?service=${service.slug}`}
                              className="inline-flex min-h-[44px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-primary-hover"
                            >
                              {t.common.bookNow}
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2" role="tablist" aria-label="Session slides">
              {services.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={sessionIdx === idx}
                  aria-label={s.name}
                  onClick={() => setSessionIdx(idx)}
                  className={cn(
                    "h-2.5 rounded-full transition-all",
                    sessionIdx === idx ? "w-8 bg-primary" : "w-2.5 bg-border hover:bg-primary/40"
                  )}
                />
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Creative 3D Meditation Section + Breathing Pause */}
      <ScrollReveal>
        <section className="py-14 sm:py-20">
          <div className="container-serenia">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5">
                <Meditation3DCard />
              </div>
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <h2 className="font-display text-3xl sm:text-[40px] text-ink">
                    A quiet space where your body remembers how to rest.
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed text-muted max-w-[58ch]">
                    Before you even step into our Adyar room or open a distance call, give your nervous system sixty seconds to soften.
                  </p>
                </div>
                <BreathingPause />
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* What Reiki Gently Supports */}
      <ScrollReveal>
        <section className="py-14 sm:py-20">
          <div className="container-serenia">
            <div className="max-w-2xl space-y-2 mb-10">
              <h2 className="font-display text-3xl sm:text-[40px] text-ink">
                {t.home.supportsTitle}
              </h2>
              <p className="text-base sm:text-lg text-muted">
                {t.home.supportsSubtitle}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.home.supportsItems.map((item, idx) => {
                const Icon = SUPPORT_ICONS[idx % SUPPORT_ICONS.length];
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group rounded-[24px] glass-panel p-6 transition-all hover:-translate-y-1 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-lavender-soft text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold text-ink group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                      {t.common.learnMore}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* How a Session Unfolds */}
      <ScrollReveal>
        <section className="py-14 sm:py-20">
          <div className="container-serenia">
            <div className="rounded-[24px] bg-gradient-to-br from-lavender-soft/85 via-white/80 to-peach/35 backdrop-blur-xl border border-white/75 shadow-[var(--shadow-card)] p-7 sm:p-12">
              <div className="max-w-xl space-y-2 mb-10">
                <h2 className="font-display text-3xl sm:text-[40px] text-ink">
                  {t.home.howItWorksTitle}
                </h2>
                <p className="text-base sm:text-lg text-muted">
                  {t.home.howItWorksSubtitle}
                </p>
              </div>

              <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {t.home.steps.map((step, index) => (
                  <li key={step.title} className="space-y-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface border border-border font-display text-lg text-primary tabular-nums">
                      {index + 1}
                    </span>
                    <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{step.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* About Teaser */}
      <ScrollReveal>
        <section className="py-14 sm:py-20">
          <div className="container-serenia">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/4] max-w-md mx-auto overflow-hidden rounded-[24px] glass-panel p-2">
                  <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                    <Image
                      src="/images/healer-anaya.jpg"
                      alt="Anaya Sundaram, Certified Usui Reiki Master Teacher in Chennai"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-6">
                <h2 className="font-display text-3xl sm:text-[40px] text-ink">
                  {t.home.aboutTitle}
                </h2>
                <p className="max-w-[60ch] text-base sm:text-lg leading-relaxed text-muted">
                  {t.home.aboutBody}
                </p>
                <ul className="grid gap-3 sm:grid-cols-3 pt-1">
                  {t.home.aboutHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm font-medium text-ink"
                    >
                      <Sparkles className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full glass-panel px-6 py-3 text-sm font-semibold text-ink hover:bg-lavender-soft transition-colors"
                  >
                    {t.home.aboutCta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Courses Preview */}
      <ScrollReveal>
        <section className="py-14 sm:py-20">
          <div className="container-serenia">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl space-y-2">
                <h2 className="font-display text-3xl sm:text-[40px] text-ink">
                  {t.home.coursesTitle}
                </h2>
                <p className="text-base sm:text-lg text-muted">
                  {t.home.coursesSubtitle}
                </p>
              </div>
              <Link
                href="/courses"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                {t.home.viewAllCourses}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {courses.map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.slug}`}
                  className="group rounded-[24px] glass-panel p-7 flex flex-col justify-between gap-5 hover:-translate-y-0.5 transition-all"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {course.level}
                    </p>
                    <h3 className="font-display text-2xl text-ink group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{course.summary}</p>
                  </div>
                  <div className="pt-4 border-t border-border/70 space-y-1.5 text-xs text-muted">
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>{course.nextBatch}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>{course.seatsLeft} seats left</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Sanctuary Atmosphere Strip */}
      <ScrollReveal>
        <section className="py-14 sm:py-20">
          <div className="container-serenia">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="max-w-xl space-y-2">
                <h2 className="font-display text-3xl sm:text-[40px] text-ink">
                  {t.home.atmosphereTitle}
                </h2>
                <p className="text-base sm:text-lg text-muted">
                  {t.home.atmosphereSubtitle}
                </p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                {t.home.viewGallery}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {gallery.map((g) => (
                <Link
                  key={g.id}
                  href="/gallery"
                  className="group relative aspect-[4/5] overflow-hidden rounded-[20px] glass-panel p-1.5"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Interactive Client Stories Carousel */}
      <ScrollReveal>
        <section className="py-14 sm:py-20">
          <div className="container-serenia">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl space-y-2">
                <h2 className="font-display text-3xl sm:text-[40px] text-ink">
                  {t.home.storiesTitle}
                </h2>
                <p className="text-base sm:text-lg text-muted">
                  {t.home.storiesSubtitle}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setStoryIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1))
                    }
                    aria-label={t.common.prevSlide}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full glass-panel text-ink hover:bg-lavender-soft transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setStoryIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1))
                    }
                    aria-label={t.common.nextSlide}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full glass-panel text-ink hover:bg-lavender-soft transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                <Link
                  href="/stories"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline ml-2"
                >
                  {t.home.viewAllStories}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${storyIdx * 100}%)` }}
              >
                {testimonials.map((item) => (
                  <div key={item.id} className="w-full shrink-0 px-0.5">
                    <blockquote className="rounded-[24px] glass-panel p-6 sm:p-12 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <Quote className="h-7 w-7 text-lavender" aria-hidden="true" />
                        <p className="text-lg sm:text-2xl leading-relaxed text-ink max-w-[58ch]">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>
                      <footer className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-semibold text-ink text-base">{item.name}</p>
                          <p className="text-sm text-muted">
                            {item.location} · {item.sessionType}
                          </p>
                        </div>
                      </footer>
                    </blockquote>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2" role="tablist" aria-label="Story slides">
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={storyIdx === idx}
                  aria-label={`Story from ${item.name}`}
                  onClick={() => setStoryIdx(idx)}
                  className={cn(
                    "h-2.5 rounded-full transition-all",
                    storyIdx === idx ? "w-8 bg-primary" : "w-2.5 bg-border hover:bg-primary/40"
                  )}
                />
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Packages Teaser + FAQ Teaser */}
      <ScrollReveal>
        <section className="py-14 sm:py-20">
          <div className="container-serenia space-y-16">
            <div className="rounded-[24px] bg-mint/45 backdrop-blur-xl border border-white/75 p-7 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display text-3xl text-ink">
                  {t.home.packagesTitle}
                </h2>
                <p className="text-base leading-relaxed text-ink/85">
                  {t.home.packagesSubtitle}
                </p>
                <p className="text-sm text-muted">{t.home.packagesNote}</p>
              </div>
              <Link
                href="/book"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
              >
                {t.nav.bookSession}
              </Link>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <h2 className="font-display text-3xl sm:text-[40px] text-ink">
                  {t.home.faqTitle}
                </h2>
                <Link
                  href="/faq"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {t.home.viewAllFaq}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <FaqAccordion items={topFaqs} idPrefix="home-faq" />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Newsletter */}
      <ScrollReveal>
        <section className="py-10">
          <div className="container-serenia">
            <div className="rounded-[24px] bg-gradient-to-r from-rose/35 via-white/80 to-lavender-soft/80 backdrop-blur-xl border border-white/75 p-7 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl space-y-2">
                <h2 className="font-display text-3xl text-ink">
                  {t.home.newsletterTitle}
                </h2>
                <p className="text-base text-muted">{t.home.newsletterSubtitle}</p>
              </div>
              <NewsletterForm />
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
