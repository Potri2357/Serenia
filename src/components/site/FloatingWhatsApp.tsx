"use client";

import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919840012345";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(
    t.common.whatsappPrefill
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsappFloatLabel}
      className="fixed bottom-5 right-5 z-30 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#2E7D5B] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#25664A]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">{t.common.whatsappFloatLabel}</span>
    </a>
  );
}
