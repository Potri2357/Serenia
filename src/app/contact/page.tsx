import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to Dr. Merlet Mershisha at Serenia Reiki Healing Centre in Adyar, Chennai.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const { topic } = await searchParams;

  return (
    <div className="container-serenia py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-display text-4xl sm:text-5xl text-ink">
          Reach out gently
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          Questions about distance Reiki, first-time jitters, or upcoming Level I &amp; II trainings? Write to us anytime.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7">
          <ContactForm defaultTopic={topic || ""} />
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-[24px] border border-border bg-surface p-7 shadow-[var(--shadow-soft)] space-y-5">
            <h2 className="font-display text-2xl text-ink">Centre Details</h2>
            <ul className="space-y-4 text-sm text-muted">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Adyar Studio (Chennai)</p>
                  <p>14, 2nd Crescent Park Road, Gandhi Nagar, Adyar, Chennai 600020</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Hours (IST)</p>
                  <p>Mon–Fri: 9:30 am – 6:30 pm</p>
                  <p>Saturday: 10:00 am – 4:00 pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Email</p>
                  <a href="mailto:anaya@serenia.in" className="text-primary underline">
                    anaya@serenia.in
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">WhatsApp</p>
                  <a
                    href="https://wa.me/919840012345"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    +91 98400 12345
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
