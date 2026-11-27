import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Quiet essays on Usui Reiki, nervous-system rest, sleep hygiene, and distance healing.",
};

export default function BlogIndexPage() {
  const posts = getBlogPosts();

  return (
    <div className="container-serenia py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-display text-4xl sm:text-5xl text-ink">
          Serenia Journal
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          Grounded guides on what happens in a Reiki room, nervous-system rest, and simple evening rituals.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col overflow-hidden rounded-[24px] border border-border bg-surface shadow-[var(--shadow-soft)]"
          >
            <div className="relative aspect-[16/10] bg-lavender-soft">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-muted">
                <span className="font-semibold text-primary">
                  {post.category}
                </span>
                <span>{post.readingTime}</span>
              </div>
              <h2 className="font-display text-2xl text-ink leading-snug">
                <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-muted flex-1">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline pt-2"
              >
                Read article
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
