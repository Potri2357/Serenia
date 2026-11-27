import { describe, expect, it } from "vitest";
import { findNextAvailableSlot, getAvailableSlots } from "@/lib/availability";
import { getAvailabilityConfig, getServices } from "@/lib/content";

describe("Availability engine (FR-201)", () => {
  const config = getAvailabilityConfig();
  const grounding = getServices()[0]; // 60 mins, 15m buffer before/after

  it("generates slots on an enabled weekday and respects Sunday off", () => {
    // 2026-12-06 is Sunday, 2026-12-07 is Monday
    const now = new Date("2026-12-01T00:00:00Z");

    const sundaySlots = getAvailableSlots({
      service: grounding,
      config,
      existingBookings: [],
      startDateStr: "2026-12-06",
      days: 1,
      visitorTimezone: "Asia/Kolkata",
      now,
    });
    expect(sundaySlots).toHaveLength(0);

    const mondaySlots = getAvailableSlots({
      service: grounding,
      config,
      existingBookings: [],
      startDateStr: "2026-12-07",
      days: 1,
      visitorTimezone: "Asia/Kolkata",
      now,
    });
    expect(mondaySlots.length).toBeGreaterThan(5);
    expect(mondaySlots[0].practitionerLabel).toBe("9:30 AM");
  });

  it("skips holiday exceptions", () => {
    const now = new Date("2026-12-20T00:00:00Z");
    const christmasSlots = getAvailableSlots({
      service: grounding,
      config,
      existingBookings: [],
      startDateStr: "2026-12-25",
      days: 1,
      visitorTimezone: "Asia/Kolkata",
      now,
    });
    expect(christmasSlots).toHaveLength(0);
  });

  it("excludes overlapping bookings including buffers", () => {
    const now = new Date("2026-12-01T00:00:00Z");
    // 2026-12-07 10:00 AM IST = 04:30 UTC to 05:30 UTC
    const slots = getAvailableSlots({
      service: grounding,
      config,
      existingBookings: [
        {
          startUtc: "2026-12-07T04:30:00.000Z",
          endUtc: "2026-12-07T05:30:00.000Z",
          bufferBefore: 15,
          bufferAfter: 15,
          status: "confirmed",
        },
      ],
      startDateStr: "2026-12-07",
      days: 1,
      visitorTimezone: "Asia/Kolkata",
      now,
    });

    const labels = slots.map((s) => s.practitionerLabel);
    expect(labels).not.toContain("10:00 AM");
    expect(labels).not.toContain("10:30 AM");
    expect(labels).not.toContain("11:00 AM");
    expect(labels).toContain("11:30 AM");
  });

  it("converts slot labels to visitor timezone", () => {
    const now = new Date("2026-12-01T00:00:00Z");
    const slots = getAvailableSlots({
      service: grounding,
      config,
      existingBookings: [],
      startDateStr: "2026-12-07",
      days: 1,
      visitorTimezone: "Asia/Singapore", // IST + 2.5 hrs
      now,
    });
    const first = slots.find((s) => s.practitionerLabel === "9:30 AM");
    expect(first?.visitorLabel).toBe("12:00 PM");
  });

  it("finds next available slot", () => {
    const now = new Date("2026-12-06T06:00:00Z"); // Sunday
    const next = findNextAvailableSlot({
      service: grounding,
      config,
      existingBookings: [],
      visitorTimezone: "Asia/Kolkata",
      now,
    });
    expect(next).not.toBeNull();
    expect(next?.visitorDateKey).toBe("2026-12-07");
  });
});
