import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
};

export default function RefundPolicyPage() {
  return (
    <div className="container-serenia py-12 sm:py-16 max-w-3xl space-y-6">
      <h1 className="font-display text-4xl text-ink">Cancellation &amp; Refund Policy</h1>
      <p className="text-sm text-muted">Last updated: 27 November 2026</p>
      <div className="space-y-4 text-base leading-relaxed text-ink/90">
        <p>
          We understand life is unpredictable. You may reschedule or cancel your confirmed session free of charge up to 24 hours before the scheduled start time.
        </p>
        <p>
          Cancellations made less than 12 hours before the session, or missed appointments without notice, may incur a 50% studio reservation fee.
        </p>
      </div>
    </div>
  );
}
