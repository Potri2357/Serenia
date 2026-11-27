import type { Metadata } from "next";
import { getGalleryItems } from "@/lib/content";
import { GalleryGrid } from "@/components/site/GalleryGrid";

export const metadata: Metadata = {
  title: "Healing Centre Gallery",
  description: "Explore the sunlit Adyar, Chennai Reiki healing centre and calm treatment spaces.",
};

export default function GalleryPage() {
  const items = getGalleryItems();

  return (
    <div className="container-serenia py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-display text-4xl sm:text-5xl text-ink">
          The Healing Centre
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          Soft natural light, quiet textures, and unhurried stillness in Adyar, Chennai. Click any photograph to inspect it closer.
        </p>
      </div>
      <GalleryGrid items={items} />
    </div>
  );
}
