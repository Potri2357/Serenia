import { NextRequest, NextResponse } from "next/server";
import { formatInTimeZone } from "date-fns-tz";
import { getAvailabilityConfig, getServiceById } from "@/lib/content";
import { findNextAvailableSlot, getAvailableSlots } from "@/lib/availability";
import { listBookings } from "@/lib/storage";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const serviceId = searchParams.get("serviceId") || "";
  const visitorTimezone = searchParams.get("tz") || "Asia/Kolkata";
  const daysParam = Number(searchParams.get("days") || "7");
  const days = Math.min(Math.max(Number.isFinite(daysParam) ? daysParam : 7, 1), 30);

  const service = getServiceById(serviceId);
  if (!service) {
    return NextResponse.json({ error: "Service not found." }, { status: 404 });
  }

  const config = getAvailabilityConfig();
  const bookings = await listBookings();

  let startDateStr = searchParams.get("startDate") || "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDateStr)) {
    startDateStr = formatInTimeZone(new Date(), visitorTimezone, "yyyy-MM-dd");
  }

  const slots = getAvailableSlots({
    service,
    config,
    existingBookings: bookings,
    startDateStr,
    days,
    visitorTimezone,
  });

  const nextAvailable = findNextAvailableSlot({
    service,
    config,
    existingBookings: bookings,
    visitorTimezone,
  });

  return NextResponse.json({
    practitionerTimezone: config.practitionerTimezone,
    visitorTimezone,
    slots,
    nextAvailable,
  });
}
