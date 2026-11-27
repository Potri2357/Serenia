import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy practices aligned with India's DPDP Act and GDPR.",
};

export default function PrivacyPage() {
  return (
    <div className="container-serenia py-12 sm:py-16 max-w-3xl space-y-6">
      <h1 className="font-display text-4xl text-ink">Privacy Policy</h1>
      <p className="text-sm text-muted">Last updated: 27 November 2026</p>
      <div className="space-y-4 text-base leading-relaxed text-ink/90">
        <p>
          Serenia Reiki Healing Centre respects your privacy and handles personal information in accordance with India&apos;s Digital Personal Data Protection (DPDP) Act and the European Union General Data Protection Regulation (GDPR) where applicable.
        </p>
        <h2 className="font-display text-2xl text-ink pt-4">What we collect</h2>
        <p>
          When you request a session or send an enquiry, we collect your name, email address, WhatsApp/phone number, time zone, and any brief note you choose to share.
        </p>
        <h2 className="font-display text-2xl text-ink pt-4">How we use it</h2>
        <p>
          Your details are used solely to review, confirm, and conduct your Reiki session or respond to your enquiry. We never sell, rent, or share your contact details with third-party marketers.
        </p>
        <h2 className="font-display text-2xl text-ink pt-4">Your rights</h2>
        <p>
          You may request a copy of your data or ask us to delete your booking records at any time by writing to anaya@serenia.in.
        </p>
      </div>
    </div>
  );
}
