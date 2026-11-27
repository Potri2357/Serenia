import { NextRequest, NextResponse } from "next/server";
import { formatInTimeZone } from "date-fns-tz";
import { parseISO } from "date-fns";
import { isAdminAuthenticated } from "@/lib/auth";
import { adminDecisionSchema } from "@/lib/validators";
import {
  appendAuditLog,
  listBookings,
  listEnquiries,
  updateBookingStatus,
} from "@/lib/storage";
import { sendEmail } from "@/lib/notify";
import { getAvailabilityConfig } from "@/lib/content";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [bookings, enquiries] = await Promise.all([
    listBookings(),
    listEnquiries(),
  ]);
  return NextResponse.json({ bookings, enquiries });
}

export async function POST(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = adminDecisionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const { id, action, note } = parsed.data;
    const nextStatus = action === "confirm" ? "confirmed" : "declined";
    const updated = await updateBookingStatus(id, nextStatus, note);

    if (!updated) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }

    const config = getAvailabilityConfig();
    const formattedTime = formatInTimeZone(
      parseISO(updated.startUtc),
      updated.visitorTimezone || config.practitionerTimezone,
      "EEEE, d MMMM yyyy · h:mm a zzz"
    );

    const subject =
      nextStatus === "confirmed"
        ? `Confirmed: ${updated.serviceName} (${updated.reference})`
        : `Update on your Serenia request (${updated.reference})`;

    const text =
      nextStatus === "confirmed"
        ? `Namaste ${updated.clientName},\n\nYour ${updated.serviceName} session on ${formattedTime} is confirmed.\n${note ? `\nNote from Dr. Merlet: ${note}\n` : ""}\nPlease arrive 5 minutes early (or join the video link sent separately). UPI / payment details: serenia@okicici (INR ${updated.priceInr}).\n\nWarmly,\nDr. Merlet Mershisha · Serenia Reiki Healing Centre`
        : `Namaste ${updated.clientName},\n\nUnfortunately we are unable to accommodate your requested slot on ${formattedTime}.\n${note ? `\nNote from Dr. Merlet: ${note}\n` : ""}\nPlease visit our booking page to choose another open time, or reply to this email so we can find a slot together.\n\nWarmly,\nDr. Merlet Mershisha · Serenia Reiki Healing Centre`;

    await Promise.all([
      sendEmail({ to: updated.clientEmail, subject, text }),
      appendAuditLog({
        actor: "admin",
        action: `booking_${nextStatus}`,
        entity: "booking",
        entityId: updated.id,
        details: note || updated.reference,
      }),
    ]);

    return NextResponse.json({ ok: true, booking: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update booking request." },
      { status: 500 }
    );
  }
}
