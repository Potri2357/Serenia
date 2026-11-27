import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Users } from "lucide-react";
import { getCourses } from "@/lib/content";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Reiki Courses & Attunements",
  description:
    "Small-group Usui Reiki Level I, Level II, and Master Teacher trainings in Chennai and hybrid online.",
};

export default function CoursesPage() {
  const courses = getCourses();

  return (
    <div className="container-serenia py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-display text-4xl sm:text-5xl text-ink">
          Reiki Trainings &amp; Attunements
        </h1>
        <p className="text-lg leading-relaxed text-muted">
          Learn to practice Reiki for yourself, your loved ones, or your own clients in intimate cohorts of six students or fewer.
        </p>
        <p className="text-sm font-medium text-primary">
          V1 Course Info · Direct seat reservation &amp; video library launch in V3
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {courses.map((course) => (
          <article
            key={course.id}
            className="flex flex-col justify-between rounded-[24px] border border-border bg-surface p-7 shadow-[var(--shadow-soft)]"
          >
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {course.level}
              </p>
              <h2 className="font-display text-2xl text-ink">
                <Link href={`/courses/${course.slug}`} className="hover:text-primary">
                  {course.title}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-muted">{course.summary}</p>

              <ul className="space-y-2 pt-2 text-xs text-muted">
                <li className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Next batch: <strong className="text-ink">{course.nextBatch}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>{course.format} · {course.seatsLeft} seats left</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-border flex items-center justify-between gap-3">
              <div className="tabular-nums">
                <span className="text-lg font-semibold text-ink">
                  {formatCurrency(course.priceInr, "INR")}
                </span>
                <span className="ml-1.5 text-xs text-muted">
                  / {formatCurrency(course.priceUsd, "USD")}
                </span>
              </div>
              <Link
                href={`/courses/${course.slug}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-white hover:bg-primary-hover"
              >
                Curriculum
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
