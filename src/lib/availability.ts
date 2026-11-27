import { addDays, addMinutes, format, isAfter, isBefore, parseISO } from "date-fns";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import type { AvailabilityConfig, Service } from "@/lib/content";

export interface ExistingBookingBlock {
  startUtc: string;
  endUtc: string;
  bufferBefore: number;
  bufferAfter: number;
  status: "pending" | "confirmed" | "declined";
}

export interface TimeSlot {
  startUtc: string;
  endUtc: string;
  practitionerLabel: string;
  visitorLabel: string;
  visitorDateKey: string;
}

function parseTimeOnDate(dateStr: string, timeStr: string, tz: string): Date {
  return fromZonedTime(`${dateStr}T${timeStr}:00`, tz);
}

/**
 * Generates available booking slots for a given service across [startDate, endDate]
 * in the visitor's requested timezone, grounded in the practitioner's timezone rules.
 */
export function getAvailableSlots(params: {
  service: Service;
  config: AvailabilityConfig;
  existingBookings: ExistingBookingBlock[];
  startDateStr: string; // YYYY-MM-DD in visitorTimezone
  days: number;
  visitorTimezone: string;
  now?: Date;
}): TimeSlot[] {
  const {
    service,
    config,
    existingBookings,
    startDateStr,
    days,
    visitorTimezone,
    now = new Date(),
  } = params;

  const minAllowedTime = addMinutes(now, config.minNoticeHours * 60);
  const maxAllowedTime = addDays(now, config.bookingWindowDays);

  // Active blocks that occupy practitioner time (pending or confirmed)
  const activeBlocks = existingBookings
    .filter((b) => b.status === "pending" || b.status === "confirmed")
    .map((b) => ({
      start: addMinutes(parseISO(b.startUtc), -b.bufferBefore),
      end: addMinutes(parseISO(b.endUtc), b.bufferAfter),
    }));

  const exceptionDates = new Set(config.exceptions.map((e) => e.date));
  const slots: TimeSlot[] = [];

  // Iterate across practitioner dates covering the requested visitor window (pad -1 to +1 day for TZ offsets)
  const baseDate = parseISO(`${startDateStr}T00:00:00Z`);
  for (let offset = -1; offset <= days + 1; offset++) {
    const cursor = addDays(baseDate, offset);
    const pracDateStr = format(cursor, "yyyy-MM-dd");

    if (exceptionDates.has(pracDateStr)) continue;

    // Determine weekday in practitioner's timezone
    const middayUtc = fromZonedTime(`${pracDateStr}T12:00:00`, config.practitionerTimezone);
    const weekdayNum = Number(formatInTimeZone(middayUtc, config.practitionerTimezone, "i")) % 7; // 0=Sun..6=Sat
    const rule = config.weeklyRules.find((r) => r.weekday === weekdayNum);
    if (!rule || !rule.enabled) continue;

    const windowStart = parseTimeOnDate(pracDateStr, rule.start, config.practitionerTimezone);
    const windowEnd = parseTimeOnDate(pracDateStr, rule.end, config.practitionerTimezone);

    let slotStart = windowStart;
    while (
      !isAfter(addMinutes(slotStart, service.durationMinutes), windowEnd)
    ) {
      const slotEnd = addMinutes(slotStart, service.durationMinutes);
      const bufferedStart = addMinutes(slotStart, -service.bufferBefore);
      const bufferedEnd = addMinutes(slotEnd, service.bufferAfter);

      const withinNotice = !isBefore(slotStart, minAllowedTime);
      const withinWindow = !isAfter(slotStart, maxAllowedTime);

      if (withinNotice && withinWindow) {
        const overlaps = activeBlocks.some(
          (block) =>
            isBefore(bufferedStart, block.end) && isAfter(bufferedEnd, block.start)
        );

        if (!overlaps) {
          const visitorDateKey = formatInTimeZone(
            slotStart,
            visitorTimezone,
            "yyyy-MM-dd"
          );
          slots.push({
            startUtc: slotStart.toISOString(),
            endUtc: slotEnd.toISOString(),
            practitionerLabel: formatInTimeZone(
              slotStart,
              config.practitionerTimezone,
              "h:mm a"
            ),
            visitorLabel: formatInTimeZone(slotStart, visitorTimezone, "h:mm a"),
            visitorDateKey,
          });
        }
      }

      slotStart = addMinutes(slotStart, config.slotStepMinutes);
    }
  }

  // Filter to requested visitor date range and sort chronologically
  const endDateStr = format(addDays(baseDate, days - 1), "yyyy-MM-dd");
  return slots
    .filter((s) => s.visitorDateKey >= startDateStr && s.visitorDateKey <= endDateStr)
    .sort((a, b) => a.startUtc.localeCompare(b.startUtc));
}

export function findNextAvailableSlot(params: {
  service: Service;
  config: AvailabilityConfig;
  existingBookings: ExistingBookingBlock[];
  visitorTimezone: string;
  now?: Date;
}): TimeSlot | null {
  const now = params.now ?? new Date();
  const todayStr = formatInTimeZone(now, params.visitorTimezone, "yyyy-MM-dd");
  const slots = getAvailableSlots({
    ...params,
    startDateStr: todayStr,
    days: params.config.bookingWindowDays,
    now,
  });
  return slots[0] ?? null;
}
