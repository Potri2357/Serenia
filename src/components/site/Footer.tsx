"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border/70 glass-soft">
      <div className="container-serenia py-8 sm:py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/images/serenia-logo.png"
              alt="Serenia logo"
              width={40}
              height={35}
              className="h-9 w-auto object-contain"
            />
            <div>
              <span className="font-display text-lg font-semibold text-ink block leading-tight">
                Serenia Reiki Healing Centre
              </span>
              <span className="text-xs text-muted flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Adyar, Chennai
                </span>
                <a
                  href="mailto:anaya@serenia.in"
                  className="inline-flex items-center gap-1 hover:text-primary"
                >
                  <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  anaya@serenia.in
                </a>
              </span>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <Link href="/sessions" className="hover:text-primary transition-colors">Sessions</Link>
            <Link href="/book" className="hover:text-primary transition-colors">Book</Link>
            <Link href="/courses" className="hover:text-primary transition-colors">Courses</Link>
            <Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
            <Link href="/login" className="hover:text-primary transition-colors">Sign in</Link>
            <Link href="/admin" className="hover:text-primary transition-colors">Healer Portal</Link>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border/70 pt-5 text-xs text-muted">
          <p>
            © {new Date().getFullYear()} Serenia Reiki Healing Centre · Complementary relaxation practice, not a medical substitute.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/legal/privacy" className="hover:text-primary">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-primary">Terms</Link>
            <Link href="/legal/refund-policy" className="hover:text-primary">Refunds</Link>
            <Link href="/legal/health-disclaimer" className="hover:text-primary">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
