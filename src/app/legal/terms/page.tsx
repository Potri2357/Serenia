import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Care",
};

export default function TermsPage() {
  return (
    <div className="container-serenia py-12 sm:py-16 max-w-3xl space-y-6">
      <h1 className="font-display text-4xl text-ink">Terms of Care</h1>
      <p className="text-sm text-muted">Last updated: 27 November 2026</p>
      <div className="space-y-4 text-base leading-relaxed text-ink/90">
        <p>
          All sessions at Serenia Reiki Healing Centre are offered by appointment. Submitting a booking request in Version 1 reserves your preferred slot for personal confirmation by Dr. Merlet Mershisha.
        </p>
        <p>
          Clients are asked to arrive 5 minutes before in-person appointments in Adyar, Chennai, or join the video link on time for distance sessions.
        </p>
      </div>
    </div>
  );
}
