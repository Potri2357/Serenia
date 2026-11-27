import type { Metadata } from "next";
import { getTestimonials } from "@/lib/content";
import { StoriesList } from "@/components/site/StoriesList";

export const metadata: Metadata = {
  title: "Client Stories",
  description: "Reflections from in-person and distance Reiki clients at Serenia.",
};

export default function StoriesPage() {
  const testimonials = getTestimonials();

  return (
    <div className="container-serenia py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-display text-4xl sm:text-5xl text-ink">
          Client Stories
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          Honest reflections from people who came seeking deeper rest, clarity, and gentle support.
        </p>
      </div>
      <StoriesList testimonials={testimonials} />
    </div>
  );
}
