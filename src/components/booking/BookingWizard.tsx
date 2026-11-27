"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { addDays, format, parseISO } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Globe2,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Moon,
  Sparkles,
  Sun,
  Wind,
} from "lucide-react";
import type { Service } from "@/lib/content";
import type { TimeSlot } from "@/lib/availability";
import type { BookingRecord } from "@/lib/storage";
import { cn, formatCurrency } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

const COMMON_TIMEZONES = [
  "Asia/Kolkata",
  "Asia/Singapore",
  "Asia/Dubai",
  "Europe/London",
  "Europe/Berlin",
  "America/New_York",
  "America/Los_Angeles",
  "Australia/Sydney",
];

const INTENTION_CHIPS = [
  { label: "Deep Sleep", icon: Moon },
  { label: "Stress Relief", icon: Wind },
  { label: "Emotional Clarity", icon: HeartHandshake },
  { label: "Morning Grounding", icon: Sun },
];

const DRAFT_KEY = "serenia_booking_draft_v1";

interface DraftState {
  step: number;
  serviceId: string;
  mode: "in_person" | "distance";
  visitorTimezone: string;
  selectedDate: string;
  selectedSlot: TimeSlot | null;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  reason: string;
  consentAccepted: boolean;
}

function generateIcsContent(booking: BookingRecord): string {
  const toIcsDate = (iso: string) =>
    iso.replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Serenia Reiki Healing Centre//Booking V1//EN",
    "BEGIN:VEVENT",
    `UID:${booking.id}@serenia.in`,
    `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
    `DTSTART:${toIcsDate(booking.startUtc)}`,
    `DTEND:${toIcsDate(booking.endUtc)}`,
    `SUMMARY:Serenia Reiki: ${booking.serviceName}`,
    `DESCRIPTION:Reference ${booking.reference}. Complementary Reiki session with Dr. Merlet Mershisha.`,
    booking.mode === "in_person"
      ? "LOCATION:Serenia Reiki Healing Centre, 14 2nd Crescent Park Rd, Adyar, Chennai"
      : "LOCATION:Online Distance Session (Link sent upon confirmation)",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function BookingWizard({ services }: { services: Service[] }) {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);

  const defaultService = useMemo(() => {
    const slug = searchParams.get("service");
    return services.find((s) => s.slug === slug) ?? services[0];
  }, [searchParams, services]);

  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(defaultService.id);
  const [mode, setMode] = useState<"in_person" | "distance">(
    defaultService.mode === "distance" ? "distance" : "in_person"
  );
  const [visitorTimezone, setVisitorTimezone] = useState("Asia/Kolkata");
  const [selectedDate, setSelectedDate] = useState(() =>
    format(new Date(), "yyyy-MM-dd")
  );
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [nextAvailable, setNextAvailable] = useState<TimeSlot | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [reason, setReason] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const selectedService = useMemo(
    () => services.find((s) => s.id === serviceId) ?? services[0],
    [services, serviceId]
  );

  // Restore draft from sessionStorage & detect browser timezone
  useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected) setVisitorTimezone(detected);

      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (raw && !searchParams.get("service")) {
        const draft = JSON.parse(raw) as Partial<DraftState>;
        if (draft.serviceId && services.some((s) => s.id === draft.serviceId)) {
          setServiceId(draft.serviceId);
        }
        if (draft.mode) setMode(draft.mode);
        if (draft.visitorTimezone) setVisitorTimezone(draft.visitorTimezone);
        if (draft.selectedDate) setSelectedDate(draft.selectedDate);
        if (draft.selectedSlot) setSelectedSlot(draft.selectedSlot);
        if (draft.clientName) setClientName(draft.clientName);
        if (draft.clientEmail) setClientEmail(draft.clientEmail);
        if (draft.clientPhone) setClientPhone(draft.clientPhone);
        if (draft.reason) setReason(draft.reason);
        if (draft.step && draft.step >= 1 && draft.step <= 4) {
          setStep(draft.step);
        }
      }
    } catch {
      // Ignore storage errors
    }
    trackEvent("start_booking", { service: defaultService.slug });
  }, [defaultService.slug, searchParams, services]);

  // Persist draft
  useEffect(() => {
    if (confirmedBooking) return;
    try {
      const draft: DraftState = {
        step,
        serviceId,
        mode,
        visitorTimezone,
        selectedDate,
        selectedSlot,
        clientName,
        clientEmail,
        clientPhone,
        reason,
        consentAccepted,
      };
      window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Ignore
    }
  }, [
    step,
    serviceId,
    mode,
    visitorTimezone,
    selectedDate,
    selectedSlot,
    clientName,
    clientEmail,
    clientPhone,
    reason,
    consentAccepted,
    confirmedBooking,
  ]);

  const fetchSlots = useCallback(async () => {
    setLoadingSlots(true);
    try {
      const res = await fetch(
        `/api/availability?serviceId=${encodeURIComponent(
          serviceId
        )}&startDate=${encodeURIComponent(selectedDate)}&days=1&tz=${encodeURIComponent(
          visitorTimezone
        )}`
      );
      if (res.ok) {
        const data = await res.json();
        setSlots(data.slots || []);
        setNextAvailable(data.nextAvailable || null);
      }
    } finally {
      setLoadingSlots(false);
    }
  }, [serviceId, selectedDate, visitorTimezone]);

  useEffect(() => {
    if (step === 2) {
      fetchSlots();
    }
  }, [step, fetchSlots]);

  const dateStrip = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 14 }, (_, i) => {
      const d = addDays(today, i);
      return {
        key: formatInTimeZone(d, visitorTimezone, "yyyy-MM-dd"),
        dayName: formatInTimeZone(d, visitorTimezone, "EEE"),
        dayNum: formatInTimeZone(d, visitorTimezone, "d MMM"),
      };
    });
  }, [visitorTimezone]);

  const goToStep = (next: number) => {
    setStep(next);
    setSubmitError("");
    setTimeout(() => {
      stepHeadingRef.current?.focus();
    }, 50);
  };

  const handleSelectService = (svc: Service) => {
    setServiceId(svc.id);
    if (svc.mode === "in_person") setMode("in_person");
    if (svc.mode === "distance") setMode("distance");
    setSelectedSlot(null);
  };

  const validateDetails = () => {
    const errs: Record<string, string> = {};
    if (clientName.trim().length < 2) {
      errs.clientName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim())) {
      errs.clientEmail = "Please enter a valid email address.";
    }
    if (clientPhone.trim().length < 7) {
      errs.clientPhone = "Please enter a valid WhatsApp or phone number.";
    }
    if (!consentAccepted) {
      errs.consentAccepted =
        "Please acknowledge the complementary wellness notice to proceed.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmitBooking = async () => {
    if (!selectedSlot) return;
    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId,
          mode,
          startUtc: selectedSlot.startUtc,
          visitorTimezone,
          clientName,
          clientEmail,
          clientPhone,
          reason,
          consentAccepted: true,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Unable to complete your request.");
        return;
      }

      setConfirmedBooking(data.booking);
      trackEvent("submit_request", { service: selectedService.slug, mode });
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore
      }
      goToStep(5);
    } catch {
      setSubmitError("Network error while sending request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const downloadIcs = () => {
    if (!confirmedBooking) return;
    const blob = new Blob([generateIcsContent(confirmedBooking)], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `serenia-${confirmedBooking.reference}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const timezoneOptions = useMemo(() => {
    return Array.from(new Set([visitorTimezone, ...COMMON_TIMEZONES]));
  }, [visitorTimezone]);

  return (
    <div className="space-y-8">
      {/* Stepper */}
      <nav aria-label="Progress" className="rounded-[24px] glass-panel p-4 sm:p-5">
        <ol className="grid grid-cols-5 gap-2">
          {t.booking.steps.map((label, idx) => {
            const num = idx + 1;
            const isActive = step === num;
            const isDone = step > num;
            return (
              <li
                key={label}
                aria-current={isActive ? "step" : undefined}
                className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left"
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors",
                    isDone
                      ? "bg-mint text-success"
                      : isActive
                      ? "bg-primary text-white"
                      : "bg-lavender-soft text-muted"
                  )}
                >
                  {isDone ? <Check className="h-4 w-4" aria-hidden="true" /> : num}
                </span>
                <span
                  className={cn(
                    "hidden sm:inline text-xs sm:text-sm font-medium truncate max-w-full",
                    isActive ? "text-ink" : "text-muted"
                  )}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main Card with AnimatePresence transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.99 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[24px] glass-panel p-5 sm:p-10"
        >
        {/* STEP 1: SERVICE */}
        {step === 1 && (
          <div className="space-y-8">
            <h2
              ref={stepHeadingRef}
              tabIndex={-1}
              className="font-display text-3xl text-ink outline-none"
            >
              {t.booking.selectService}
            </h2>

            <div className="grid gap-4 md:grid-cols-2" role="radiogroup" aria-label="Reiki session options">
              {services.map((svc) => {
                const selected = svc.id === serviceId;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSelectService(svc)}
                    className={cn(
                      "flex flex-col justify-between rounded-[20px] border p-6 text-left transition-all",
                      selected
                        ? "border-primary bg-lavender-soft/65 ring-2 ring-primary/20"
                        : "border-border bg-background/60 hover:bg-lavender-soft/30"
                    )}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xl text-ink">{svc.name}</span>
                        <span className="text-sm font-semibold text-primary tabular-nums">
                          {formatCurrency(svc.priceInr, "INR")}
                        </span>
                      </div>
                      <p className="text-sm text-muted leading-relaxed">{svc.tagline}</p>
                    </div>
                    <div className="mt-4 flex items-center gap-3 text-xs text-muted tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {svc.durationMinutes} mins
                      </span>
                      <span>·</span>
                      <span>
                        {svc.mode === "both"
                          ? "In-person or Distance"
                          : svc.mode === "in_person"
                          ? "In-person (Chennai)"
                          : "Distance (Online)"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedService.mode === "both" && (
              <fieldset className="space-y-3 pt-2">
                <legend className="text-sm font-semibold text-ink">
                  How would you like to attend?
                </legend>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setMode("in_person")}
                    aria-pressed={mode === "in_person"}
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-sm font-medium",
                      mode === "in_person"
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-surface text-ink hover:bg-lavender-soft"
                    )}
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    In-person · Adyar, Chennai
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("distance")}
                    aria-pressed={mode === "distance"}
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-sm font-medium",
                      mode === "distance"
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-surface text-ink hover:bg-lavender-soft"
                    )}
                  >
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                    Distance · Google Meet / Audio
                  </button>
                </div>
              </fieldset>
            )}

            <div className="flex justify-end pt-4 border-t border-border">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white hover:bg-primary-hover"
              >
                {t.booking.continueBtn}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: DATE & TIME */}
        {step === 2 && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-display text-3xl text-ink outline-none"
              >
                {t.booking.selectDateTime}
              </h2>

              <div className="flex items-center gap-2">
                <label htmlFor="booking-tz" className="text-xs font-medium text-muted">
                  {t.booking.timezoneLabel}
                </label>
                <select
                  id="booking-tz"
                  value={visitorTimezone}
                  onChange={(e) => {
                    setVisitorTimezone(e.target.value);
                    setSelectedSlot(null);
                  }}
                  className="min-h-[40px] rounded-[12px] border border-border bg-background px-3 text-xs font-medium text-ink"
                >
                  {timezoneOptions.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {nextAvailable && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-lavender-soft/65 px-5 py-3.5">
                <div className="flex items-center gap-2.5 text-sm text-ink">
                  <Sparkles className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>
                    Next opening:{" "}
                    <strong>
                      {formatInTimeZone(
                        parseISO(nextAvailable.startUtc),
                        visitorTimezone,
                        "EEE, d MMM · h:mm a"
                      )}
                    </strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDate(nextAvailable.visitorDateKey);
                    setSelectedSlot(nextAvailable);
                    trackEvent("select_slot", { shortcut: true });
                  }}
                  className="min-h-[36px] rounded-full bg-surface border border-border px-4 text-xs font-semibold text-primary hover:bg-lavender"
                >
                  {t.booking.nextAvailable}
                </button>
              </div>
            )}

            {/* Date Strip */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                Choose a date
              </span>
              <div className="flex gap-2.5 overflow-x-auto pb-2">
                {dateStrip.map((d) => {
                  const active = selectedDate === d.key;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => {
                        setSelectedDate(d.key);
                        setSelectedSlot(null);
                      }}
                      aria-pressed={active}
                      className={cn(
                        "flex min-w-[82px] min-h-[68px] shrink-0 flex-col items-center justify-center rounded-2xl border px-3 py-2 transition-colors",
                        active
                          ? "border-primary bg-primary text-white"
                          : "border-border bg-background text-ink hover:bg-lavender-soft"
                      )}
                    >
                      <span className="text-xs opacity-80">{d.dayName}</span>
                      <span className="text-sm font-semibold tabular-nums">{d.dayNum}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slots */}
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                Available times ({visitorTimezone})
              </span>

              {loadingSlots ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" aria-busy="true">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-12 animate-pulse rounded-[14px] bg-lavender-soft"
                    />
                  ))}
                </div>
              ) : slots.length === 0 ? (
                <p className="rounded-2xl border border-border bg-background p-6 text-sm text-muted">
                  {t.booking.noSlots}
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {slots.map((slot) => {
                    const active = selectedSlot?.startUtc === slot.startUtc;
                    return (
                      <button
                        key={slot.startUtc}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot);
                          trackEvent("select_slot", { shortcut: false });
                        }}
                        aria-pressed={active}
                        className={cn(
                          "min-h-[48px] rounded-[14px] border px-3 py-2 text-sm font-semibold tabular-nums transition-colors",
                          active
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-background text-ink hover:bg-lavender-soft"
                        )}
                      >
                        {slot.visitorLabel}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-ink hover:bg-lavender-soft"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t.booking.backBtn}
              </button>
              <button
                type="button"
                disabled={!selectedSlot}
                onClick={() => goToStep(3)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-45"
              >
                {t.booking.continueBtn}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: DETAILS */}
        {step === 3 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (validateDetails()) goToStep(4);
            }}
            className="space-y-6"
            noValidate
          >
            <h2
              ref={stepHeadingRef}
              tabIndex={-1}
              className="font-display text-3xl text-ink outline-none"
            >
              {t.booking.yourDetails}
            </h2>

            {/* Honeypot */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="book-website">Website</label>
              <input
                id="book-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="book-name" className="block text-sm font-medium text-ink">
                Full name <span aria-hidden="true" className="text-danger">*</span>
              </label>
              <input
                id="book-name"
                name="clientName"
                type="text"
                required
                autoComplete="name"
                value={clientName}
                onChange={(e) => {
                  setClientName(e.target.value);
                  setFieldErrors((p) => ({ ...p, clientName: "" }));
                }}
                aria-invalid={Boolean(fieldErrors.clientName)}
                aria-describedby={fieldErrors.clientName ? "err-name" : undefined}
                className="w-full min-h-[48px] rounded-[14px] border border-border bg-background px-4 text-base text-ink"
              />
              {fieldErrors.clientName && (
                <p id="err-name" className="text-sm text-danger">
                  {fieldErrors.clientName}
                </p>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="book-phone" className="block text-sm font-medium text-ink">
                  WhatsApp or phone <span aria-hidden="true" className="text-danger">*</span>
                </label>
                <input
                  id="book-phone"
                  name="clientPhone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+91 98400 12345"
                  value={clientPhone}
                  onChange={(e) => {
                    setClientPhone(e.target.value);
                    setFieldErrors((p) => ({ ...p, clientPhone: "" }));
                  }}
                  aria-invalid={Boolean(fieldErrors.clientPhone)}
                  aria-describedby={fieldErrors.clientPhone ? "err-phone" : undefined}
                  className="w-full min-h-[48px] rounded-[14px] border border-border bg-background px-4 text-base text-ink"
                />
                {fieldErrors.clientPhone && (
                  <p id="err-phone" className="text-sm text-danger">
                    {fieldErrors.clientPhone}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="book-email" className="block text-sm font-medium text-ink">
                  Email address <span aria-hidden="true" className="text-danger">*</span>
                </label>
                <input
                  id="book-email"
                  name="clientEmail"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={clientEmail}
                  onChange={(e) => {
                    setClientEmail(e.target.value);
                    setFieldErrors((p) => ({ ...p, clientEmail: "" }));
                  }}
                  aria-invalid={Boolean(fieldErrors.clientEmail)}
                  aria-describedby={fieldErrors.clientEmail ? "err-email" : undefined}
                  className="w-full min-h-[48px] rounded-[14px] border border-border bg-background px-4 text-base text-ink"
                />
                {fieldErrors.clientEmail && (
                  <p id="err-email" className="text-sm text-danger">
                    {fieldErrors.clientEmail}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="block text-sm font-medium text-ink">
                Choose an energy focus (optional)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {INTENTION_CHIPS.map((chip) => {
                  const Icon = chip.icon;
                  const active = reason.includes(chip.label);
                  return (
                    <motion.button
                      key={chip.label}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() =>
                        setReason((prev) =>
                          prev.includes(chip.label)
                            ? prev.replace(chip.label, "").replace(/^\s*·\s*|\s*·\s*$/g, "").trim()
                            : prev
                            ? `${prev} · ${chip.label}`
                            : chip.label
                        )
                      }
                      aria-pressed={active}
                      className={cn(
                        "flex min-h-[44px] items-center gap-2 rounded-[14px] border px-3 py-2 text-xs font-medium transition-colors",
                        active
                          ? "border-primary bg-primary text-white"
                          : "border-border bg-surface/80 text-ink hover:bg-lavender-soft"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{chip.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="book-reason" className="block text-sm font-medium text-ink">
                What brings you to Reiki? (optional)
              </label>
              <textarea
                id="book-reason"
                name="reason"
                rows={3}
                maxLength={500}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="E.g. better sleep, work stress, first time trying Reiki…"
                className="w-full rounded-[14px] border border-border bg-background p-4 text-base text-ink"
              />
            </div>

            <div className="rounded-2xl bg-lavender-soft/60 p-4 space-y-2">
              <div className="flex items-start gap-3">
                <input
                  id="book-consent"
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => {
                    setConsentAccepted(e.target.checked);
                    setFieldErrors((p) => ({ ...p, consentAccepted: "" }));
                  }}
                  aria-invalid={Boolean(fieldErrors.consentAccepted)}
                  className="mt-1 h-5 w-5 accent-primary rounded"
                />
                <label htmlFor="book-consent" className="text-sm leading-relaxed text-ink">
                  {t.booking.consentLabel}
                </label>
              </div>
              {fieldErrors.consentAccepted && (
                <p className="text-sm text-danger pl-8">{fieldErrors.consentAccepted}</p>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-ink hover:bg-lavender-soft"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t.booking.backBtn}
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white hover:bg-primary-hover"
              >
                {t.booking.continueBtn}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: REVIEW & SUBMIT */}
        {step === 4 && selectedSlot && (
          <div className="space-y-8">
            <h2
              ref={stepHeadingRef}
              tabIndex={-1}
              className="font-display text-3xl text-ink outline-none"
            >
              {t.booking.reviewRequest}
            </h2>

            <dl className="divide-y divide-border rounded-[20px] border border-border bg-background/70 px-6">
              <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-sm text-muted">Session</dt>
                <dd className="text-sm font-semibold text-ink">
                  {selectedService.name} ({selectedService.durationMinutes} mins)
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-sm text-muted">Format</dt>
                <dd className="text-sm font-semibold text-ink">
                  {mode === "in_person" ? "In-person · Adyar, Chennai" : "Distance · Video / Audio"}
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-sm text-muted">Requested Date &amp; Time</dt>
                <dd className="text-sm font-semibold text-ink tabular-nums">
                  {formatInTimeZone(
                    parseISO(selectedSlot.startUtc),
                    visitorTimezone,
                    "EEEE, d MMMM yyyy · h:mm a zzz"
                  )}
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-sm text-muted">Session Fee</dt>
                <dd className="text-sm font-semibold text-ink tabular-nums">
                  {formatCurrency(selectedService.priceInr, "INR")} /{" "}
                  {formatCurrency(selectedService.priceUsd, "USD")}
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-sm text-muted">Client</dt>
                <dd className="text-sm font-medium text-ink text-right">
                  {clientName} · {clientPhone} · {clientEmail}
                </dd>
              </div>
            </dl>

            <p className="rounded-2xl bg-peach/45 px-5 py-4 text-sm text-ink/90">
              {t.booking.disclaimerNotice}
            </p>

            {submitError && (
              <p role="alert" className="rounded-xl bg-rose/40 px-4 py-3 text-sm text-danger">
                {submitError}
              </p>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <button
                type="button"
                onClick={() => goToStep(3)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-ink hover:bg-lavender-soft"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t.booking.backBtn}
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmitBooking}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-60"
              >
                {submitting ? t.booking.submittingBtn : t.booking.submitBtn}
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: CONFIRMATION */}
        {step === 5 && confirmedBooking && (
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.8, opacity: 0.7 }}
                  animate={{ scale: 1.75, opacity: 0 }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full bg-mint"
                />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-mint text-success">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>
              <div className="space-y-1">
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="font-display text-3xl text-ink outline-none"
                >
                  {t.booking.confirmed}
                </h2>
                <p className="text-base text-muted">
                  Reference <strong className="text-ink tabular-nums">{confirmedBooking.reference}</strong> · Confirmation sent to {confirmedBooking.clientEmail}.
                </p>
              </div>
            </div>

            <div className="rounded-[20px] border border-border bg-lavender-soft/45 p-6 space-y-2 text-sm text-ink">
              <p className="flex items-center gap-2 font-semibold">
                <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                {confirmedBooking.serviceName}
              </p>
              <p className="text-muted tabular-nums">
                {formatInTimeZone(
                  parseISO(confirmedBooking.startUtc),
                  confirmedBooking.visitorTimezone,
                  "EEEE, d MMMM yyyy · h:mm a zzz"
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={downloadIcs}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-semibold text-ink hover:bg-lavender-soft"
              >
                <CalendarPlus className="h-4 w-4 text-primary" aria-hidden="true" />
                {t.booking.addToCalendar}
              </button>
              <a
                href={`https://wa.me/${
                  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919840012345"
                }?text=${encodeURIComponent(
                  `Namaste Dr. Merlet, I just submitted booking request ${confirmedBooking.reference} for ${confirmedBooking.serviceName}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2E7D5B] px-5 text-sm font-semibold text-white hover:bg-[#25664A]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.booking.whatsappShare}
              </a>
            </div>

            <div className="rounded-[20px] border border-border bg-surface p-6 space-y-2">
              <h3 className="text-base font-semibold text-ink">
                {t.booking.aftercareTitle}
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted">
                <li>Wear comfortable, loose cotton clothing.</li>
                <li>Avoid heavy meals or excess caffeine 2 hours before your session.</li>
                <li>Keep a glass of water nearby for gentle hydration afterwards.</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                setConfirmedBooking(null);
                setSelectedSlot(null);
                goToStep(1);
              }}
              className="text-sm font-semibold text-primary hover:underline"
            >
              {t.booking.bookAnother}
            </button>
          </div>
        )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
