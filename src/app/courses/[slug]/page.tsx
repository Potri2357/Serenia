import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Users } from "lucide-react";
import { getCourseBySlug, getCourses } from "@/lib/content";
import { formatCurrency } from "@/lib/utils";

export function generateStaticParams() {
  return getCourses().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};
  return { title: course.title, description: course.summary };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <div className="container-serenia py-12 sm:py-16 space-y-12">
      <div>
        <Link
          href="/courses"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted hover:text-primary mb-6"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All courses
        </Link>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {course.level}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-ink">
              {course.title}
            </h1>
            <p className="text-lg leading-relaxed text-muted">{course.summary}</p>

            <div className="space-y-4 pt-2">
              <h2 className="font-display text-2xl text-ink">What you will learn</h2>
              <ul className="space-y-3">
                {course.curriculum.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-ink/90">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint text-success">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] bg-lavender-soft/70 p-6 space-y-2">
              <h2 className="text-sm font-semibold text-ink">Included in your training</h2>
              <p className="text-sm leading-relaxed text-muted">{course.includes}</p>
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-[24px] border border-border bg-surface p-7 shadow-[var(--shadow-card)] space-y-6">
            <div className="flex items-baseline justify-between border-b border-border pb-4">
              <span className="text-sm text-muted">Tuition</span>
              <div className="tabular-nums text-right">
                <span className="text-2xl font-semibold text-ink">
                  {formatCurrency(course.priceInr, "INR")}
                </span>
                <span className="ml-2 text-sm text-muted">
                  / {formatCurrency(course.priceUsd, "USD")}
                </span>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span>Next batch: <strong className="text-ink">{course.nextBatch}</strong></span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span>{course.duration}</span>
              </li>
              <li className="flex items-center gap-3">
                <Users className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span>{course.format} ({course.seatsLeft} seats left)</span>
              </li>
            </ul>

            <Link
              href={`/contact?topic=${encodeURIComponent(`Course Enquiry: ${course.title}`)}`}
              className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
            >
              Enquire to reserve a seat
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
