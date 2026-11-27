import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/content";

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getBlogPosts().filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { "@type": "Person", name: post.author },
    image: post.image,
  };

  return (
    <article className="container-serenia py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="max-w-3xl mx-auto space-y-8">
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Journal
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="font-semibold text-primary">
              {post.category}
            </span>
            <span>·</span>
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span>{post.readingTime}</span>
            <span>·</span>
            <span>By {post.author}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-ink">
            {post.title}
          </h1>
          <p className="text-lg text-muted leading-relaxed">{post.excerpt}</p>
        </header>

        <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] border border-border bg-lavender-soft">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="space-y-6 text-lg leading-relaxed text-ink/90 max-w-[68ch]">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="rounded-[24px] border border-border bg-lavender-soft/60 p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl text-ink">Ready to experience a session?</h2>
            <p className="text-sm text-muted">Book an in-person visit in Chennai or a distance session.</p>
          </div>
          <Link
            href="/book"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-primary-hover"
          >
            Request a Session
          </Link>
        </div>

        {related.length > 0 && (
          <section className="pt-8 border-t border-border space-y-6">
            <h2 className="font-display text-2xl text-ink">More from the journal</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="rounded-[20px] border border-border bg-surface p-5 hover:border-primary/40 transition-colors space-y-2"
                >
                  <span className="text-xs font-medium text-primary">{r.category}</span>
                  <h3 className="font-display text-xl text-ink">{r.title}</h3>
                  <p className="text-xs text-muted">{r.readingTime}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
