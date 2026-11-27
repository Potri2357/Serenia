import { Suspense } from "react";
import type { Metadata } from "next";
import { getServices } from "@/lib/content";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { ThreeAmbientAura } from "@/components/site/ThreeAmbientAura";

export const metadata: Metadata = {
  title: "Book a Reiki Session",
  description:
    "Request an in-person Reiki session in Adyar, Chennai or a live distance Reiki session in your time zone.",
};

export default function BookPage() {
  const services = getServices();

  return (
    <div className="relative overflow-hidden py-12 sm:py-16">
      <ThreeAmbientAura />
      <div className="container-serenia relative z-10 max-w-4xl space-y-8">
        <div className="space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl text-ink">
            Request a Reiki Session
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            Choose your session and preferred time. Anaya reviews and confirms every request personally by email and WhatsApp.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-[24px] glass-panel" />
          }
        >
          <BookingWizard services={services} />
        </Suspense>
      </div>
    </div>
  );
}
