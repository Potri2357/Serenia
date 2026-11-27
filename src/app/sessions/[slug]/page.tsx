import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock, Globe2, MapPin } from "lucide-react";
import { getServiceBySlug, getServices } from "@/lib/content";
import { formatCurrency } from "@/lib/utils";
import { FaqAccordion } from "@/components/site/FaqAccordion";

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.tagline,
  };
}

export default async function SessionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div className="container-serenia py-12 sm:py-16 space-y-16">
      <div>
        <Link
          href="/sessions"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted hover:text-primary mb-6"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All sessions
        </Link>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-border bg-lavender-soft shadow-[var(--shadow-card)]">
              <Image
                src={service.image}
                alt={service.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                {service.mode === "distance" ? (
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                )}
                {service.mode === "both"
                  ? "In-person (Chennai) or Distance"
                  : service.mode === "in_person"
                  ? "In-person · Adyar, Chennai"
                  : "Distance · Video / Audio"}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-ink tabular-nums">
                <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                {service.durationMinutes} mins
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl text-ink">
              {service.name}
            </h1>
            <p className="text-lg leading-relaxed text-muted">{service.tagline}</p>

            <div className="rounded-[20px] border border-border bg-surface p-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-muted">Session fee</span>
                <div className="tabular-nums text-right">
                  <span className="text-2xl font-semibold text-ink">
                    {formatCurrency(service.priceInr, "INR")}
                  </span>
                  <span className="ml-2 text-sm text-muted">
                    / {formatCurrency(service.priceUsd, "USD")}
                  </span>
                </div>
              </div>
              <Link
                href={`/book?service=${service.slug}`}
                className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-white hover:bg-primary-hover transition-colors"
              >
                Request this session
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-xs text-muted text-center">
                No payment required upfront in V1 · Confirm with Dr. Merlet first
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <h2 className="text-lg font-semibold text-ink">Key benefits</h2>
              <ul className="space-y-2.5">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-base text-ink/90">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint text-success">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <section className="rounded-[24px] border border-border bg-surface p-8 space-y-3">
          <h2 className="font-display text-2xl text-ink">What to expect</h2>
          <p className="text-base leading-relaxed text-muted">{service.whatToExpect}</p>
        </section>
        <section className="rounded-[24px] border border-border bg-surface p-8 space-y-3">
          <h2 className="font-display text-2xl text-ink">Who it is for</h2>
          <p className="text-base leading-relaxed text-muted">{service.whoItIsFor}</p>
        </section>
      </div>

      {service.faqs.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-display text-3xl text-ink">Session questions</h2>
          <FaqAccordion items={service.faqs} idPrefix={`svc-${service.slug}`} />
        </section>
      )}
    </div>
  );
}
