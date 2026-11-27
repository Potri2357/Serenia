"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Mail } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="container-serenia py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/serenia-logo.png"
                alt="Serenia logo"
                width={40}
                height={35}
                className="h-9 w-auto object-contain"
              />
              <span className="font-display text-2xl font-semibold text-ink">Serenia</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {t.footer.tagline}
            </p>
            <ul className="space-y-2 text-sm text-muted pt-2">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                <span>14, 2nd Crescent Park Rd, Gandhi Nagar, Adyar, Chennai 600020</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span>Mon–Fri 9:30 am – 6:30 pm · Sat 10:00 am – 4:00 pm IST</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <a href="mailto:anaya@serenia.in" className="hover:text-primary underline decoration-border">
                  anaya@serenia.in
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-ink">{t.footer.practice}</h2>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link href="/sessions" className="hover:text-primary">{t.nav.sessions}</Link></li>
              <li><Link href="/book" className="hover:text-primary">{t.nav.bookSession}</Link></li>
              <li><Link href="/courses" className="hover:text-primary">{t.nav.courses}</Link></li>
              <li><Link href="/about" className="hover:text-primary">{t.nav.about}</Link></li>
              <li><Link href="/gallery" className="hover:text-primary">{t.nav.gallery}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-ink">{t.footer.learn}</h2>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link href="/stories" className="hover:text-primary">{t.nav.stories}</Link></li>
              <li><Link href="/blog" className="hover:text-primary">{t.nav.journal}</Link></li>
              <li><Link href="/faq" className="hover:text-primary">{t.nav.faq}</Link></li>
              <li><Link href="/contact" className="hover:text-primary">{t.nav.contact}</Link></li>
              <li><Link href="/admin" className="hover:text-primary">{t.nav.admin}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-ink">{t.footer.legal}</h2>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link href="/legal/privacy" className="hover:text-primary">Privacy Policy (DPDP &amp; GDPR)</Link></li>
              <li><Link href="/legal/terms" className="hover:text-primary">Terms of Care</Link></li>
              <li><Link href="/legal/refund-policy" className="hover:text-primary">Cancellation &amp; Refunds</Link></li>
              <li><Link href="/legal/health-disclaimer" className="hover:text-primary">Complementary Health Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-lavender-soft/75 p-5 text-xs leading-relaxed text-muted">
          {t.footer.disclaimer}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <p>Light mode sanctuary · Chennai, India</p>
        </div>
      </div>
    </footer>
  );
}
