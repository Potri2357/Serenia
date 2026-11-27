"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatInTimeZone } from "date-fns-tz";
import { parseISO } from "date-fns";
import { Check, LogOut, Mail, X } from "lucide-react";
import type { BookingRecord, EnquiryRecord } from "@/lib/storage";
import { cn, formatCurrency } from "@/lib/utils";

export function AdminDashboard({
  initialBookings,
  initialEnquiries,
}: {
  initialBookings: BookingRecord[];
  initialEnquiries: EnquiryRecord[];
}) {
  const router = useRouter();
  const [bookings, setBookings] = useState(initialBookings);
  const [tab, setTab] = useState<"bookings" | "enquiries">("bookings");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "confirmed" | "declined">("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState("");

  const filteredBookings = bookings.filter((b) =>
    statusFilter === "all" ? true : b.status === statusFilter
  );

  async function handleDecision(id: string, action: "confirm" | "decline") {
    setBusyId(id);
    setBanner("");
    try {
      const res = await fetch("/api/admin/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action, note: notes[id] || "" }),
      });
      const data = await res.json();
      if (res.ok && data.booking) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? data.booking : b))
        );
        setBanner(
          `Request ${data.booking.reference} marked as ${data.booking.status} and client emailed.`
        );
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl text-ink">
            Serenia Admin-Lite
          </h1>
          <p className="text-sm text-muted">
            Review V1 booking requests, confirm or decline slots, and read client enquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border bg-surface px-4 text-xs font-semibold text-ink hover:bg-lavender-soft self-start sm:self-auto"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </button>
      </div>

      {banner && (
        <div role="status" className="rounded-2xl bg-mint/55 px-5 py-3.5 text-sm font-medium text-ink">
          {banner}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("bookings")}
            className={cn(
              "min-h-[40px] rounded-full px-5 text-sm font-semibold",
              tab === "bookings"
                ? "bg-primary text-white"
                : "bg-surface border border-border text-ink"
            )}
          >
            Booking Requests ({bookings.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("enquiries")}
            className={cn(
              "min-h-[40px] rounded-full px-5 text-sm font-semibold",
              tab === "enquiries"
                ? "bg-primary text-white"
                : "bg-surface border border-border text-ink"
            )}
          >
            Enquiries ({initialEnquiries.length})
          </button>
        </div>

        {tab === "bookings" && (
          <div className="flex flex-wrap gap-1.5">
            {(["all", "pending", "confirmed", "declined"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={cn(
                  "min-h-[34px] rounded-full px-3.5 text-xs font-medium capitalize",
                  statusFilter === s
                    ? "bg-lavender text-primary font-semibold"
                    : "text-muted hover:text-ink"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === "bookings" && (
        <div className="space-y-4">
          {filteredBookings.length === 0 ? (
            <div className="rounded-[24px] border border-border bg-surface p-10 text-center text-muted">
              No booking requests match this filter yet.
            </div>
          ) : (
            filteredBookings.map((b) => (
              <article
                key={b.id}
                className="rounded-[24px] border border-border bg-surface p-6 shadow-[var(--shadow-soft)] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-semibold tabular-nums text-muted">
                        {b.reference}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-3 py-0.5 text-xs font-semibold capitalize",
                          b.status === "confirmed"
                            ? "bg-mint text-success"
                            : b.status === "declined"
                            ? "bg-rose/60 text-danger"
                            : "bg-peach text-warning"
                        )}
                      >
                        {b.status}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl text-ink">
                      {b.clientName} — {b.serviceName}
                    </h2>
                    <p className="text-sm text-muted tabular-nums">
                      IST:{" "}
                      {formatInTimeZone(
                        parseISO(b.startUtc),
                        "Asia/Kolkata",
                        "EEE, d MMM yyyy · h:mm a"
                      )}{" "}
                      · {b.mode === "in_person" ? "In-person" : "Distance"} ·{" "}
                      {formatCurrency(b.priceInr, "INR")}
                    </p>
                    <p className="text-sm text-ink/85">
                      {b.clientEmail} · {b.clientPhone}
                    </p>
                    {b.reason && (
                      <p className="mt-2 rounded-xl bg-background px-3.5 py-2.5 text-sm text-muted">
                        &ldquo;{b.reason}&rdquo;
                      </p>
                    )}
                  </div>

                  {b.status === "pending" && (
                    <div className="flex flex-col gap-2 sm:min-w-[260px]">
                      <input
                        type="text"
                        placeholder="Optional note for client email…"
                        value={notes[b.id] || ""}
                        onChange={(e) =>
                          setNotes((p) => ({ ...p, [b.id]: e.target.value }))
                        }
                        className="min-h-[40px] rounded-[12px] border border-border bg-background px-3 text-xs text-ink"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={busyId === b.id}
                          onClick={() => handleDecision(b.id, "confirm")}
                          className="flex-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-success px-4 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Confirm
                        </button>
                        <button
                          type="button"
                          disabled={busyId === b.id}
                          onClick={() => handleDecision(b.id, "decline")}
                          className="flex-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-4 text-xs font-semibold text-danger hover:bg-rose/30 disabled:opacity-50"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          Decline
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {tab === "enquiries" && (
        <div className="space-y-4">
          {initialEnquiries.length === 0 ? (
            <div className="rounded-[24px] border border-border bg-surface p-10 text-center text-muted">
              No contact enquiries received yet.
            </div>
          ) : (
            initialEnquiries.map((e) => (
              <article
                key={e.id}
                className="rounded-[24px] border border-border bg-surface p-6 shadow-[var(--shadow-soft)] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl text-ink">{e.subject}</h2>
                  <span className="text-xs text-muted tabular-nums">
                    {e.createdAt.slice(0, 10)}
                  </span>
                </div>
                <p className="text-sm text-primary flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {e.name} ({e.email}) {e.phone ? `· ${e.phone}` : ""}
                </p>
                <p className="text-sm text-ink/90 leading-relaxed pt-1">{e.message}</p>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
