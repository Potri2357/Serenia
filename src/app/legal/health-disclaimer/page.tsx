import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Complementary Health Disclaimer",
};

export default function HealthDisclaimerPage() {
  return (
    <div className="container-serenia py-12 sm:py-16 max-w-3xl space-y-6">
      <h1 className="font-display text-4xl text-ink">Complementary Health Disclaimer</h1>
      <div className="space-y-4 text-base leading-relaxed text-ink/90">
        <p>
          Reiki is a gentle, non-invasive complementary relaxation and energy-balancing practice. Practitioners at Serenia do not diagnose medical or psychological conditions, prescribe medications, or perform medical treatments.
        </p>
        <p>
          Reiki is not a substitute for care from a licensed physician, psychiatrist, or qualified healthcare professional. Please continue all prescribed treatments and consult your doctor for any medical concerns.
        </p>
      </div>
    </div>
  );
}
