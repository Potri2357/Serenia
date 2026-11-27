"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/sessions", label: t.nav.sessions },
    { href: "/about", label: t.nav.about },
    { href: "/courses", label: t.nav.courses },
    { href: "/stories", label: t.nav.stories },
    { href: "/blog", label: t.nav.journal },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="container-serenia flex h-20 sm:h-24 items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3 text-ink hover:text-primary transition-colors min-w-0"
        >
          <Image
            src="/images/serenia-logo.png"
            alt="Serenia logo"
            width={64}
            height={56}
            className="h-11 sm:h-14 w-auto object-contain shrink-0"
            priority
          />
          <span className="font-display text-xl sm:text-[26px] font-semibold tracking-tight text-ink truncate">
            Serenia
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-lavender/60 text-primary"
                    : "text-muted hover:text-ink hover:bg-lavender-soft"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/login"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-full px-3.5 py-2 text-sm font-medium text-muted hover:text-ink hover:bg-lavender-soft transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/book"
            className="inline-flex min-h-[40px] sm:min-h-[44px] items-center justify-center rounded-full bg-primary px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover whitespace-nowrap"
          >
            {t.nav.bookSession}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-border bg-surface px-6 py-5 shadow-lg"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium",
                  pathname === item.href
                    ? "bg-lavender/50 text-primary"
                    : "text-ink hover:bg-lavender-soft"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/gallery"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-ink hover:bg-lavender-soft"
            >
              {t.nav.gallery}
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-primary hover:bg-lavender-soft"
            >
              Sign in
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
