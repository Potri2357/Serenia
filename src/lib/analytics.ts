"use client";

export type AnalyticsEventName =
  | "view_session"
  | "start_booking"
  | "select_slot"
  | "submit_request"
  | "newsletter_signup";

const CONSENT_KEY = "serenia_cookie_consent";

export function getAnalyticsConsent(): "accepted" | "declined" | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === "accepted" || val === "declined") return val;
    return null;
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(value: "accepted" | "declined") {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Ignore storage errors
  }
}

export function trackEvent(
  event: AnalyticsEventName,
  properties?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "accepted") return;

  // Hook for GA4 / PostHog when configured
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    posthog?: { capture: (e: string, p?: Record<string, unknown>) => void };
  };
  if (typeof w.gtag === "function") {
    w.gtag("event", event, properties);
  }
  if (w.posthog && typeof w.posthog.capture === "function") {
    w.posthog.capture(event, properties);
  }
}
