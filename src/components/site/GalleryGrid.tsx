"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { GalleryItem } from "@/lib/content";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<GalleryItem | null>(null);

  const openLightbox = (item: GalleryItem) => {
    setActive(item);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setActive(null);
  };

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <figure
            key={item.id}
            className="overflow-hidden rounded-[24px] border border-border bg-surface shadow-[var(--shadow-soft)]"
          >
            <button
              type="button"
              onClick={() => openLightbox(item)}
              className="group relative block w-full aspect-[4/3] overflow-hidden bg-lavender-soft text-left"
              aria-label={`View larger image: ${item.title}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="font-medium text-ink text-sm">{item.title}</p>
                <p className="text-xs text-muted">{item.credit}</p>
              </div>
              <span className="text-xs font-semibold text-primary">
                {item.category}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Native <dialog> lightbox per modern-web-guidance */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        closedby="any"
        onClose={() => setActive(null)}
        className="m-auto w-[min(92vw,860px)] rounded-[24px] border border-border bg-surface p-0 shadow-2xl"
      >
        {active && (
          <div>
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h1 id="lightbox-title" className="font-display text-xl text-ink">
                {active.title}
              </h1>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink hover:bg-lavender-soft"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full bg-lavender-soft">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <p className="px-6 py-3 text-xs text-muted">{active.credit}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
