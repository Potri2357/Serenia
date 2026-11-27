import { describe, expect, it } from "vitest";
import { bookingRequestSchema, enquirySchema } from "@/lib/validators";

describe("Validators", () => {
  it("accepts a valid V1 booking request", () => {
    const res = bookingRequestSchema.safeParse({
      serviceId: "svc-grounding",
      mode: "in_person",
      startUtc: "2026-12-07T04:30:00.000Z",
      visitorTimezone: "Asia/Kolkata",
      clientName: "Meera Raman",
      clientEmail: "meera@example.com",
      clientPhone: "+91 98400 12345",
      reason: "Better sleep",
      consentAccepted: true,
    });
    expect(res.success).toBe(true);
  });

  it("rejects booking request without consent", () => {
    const res = bookingRequestSchema.safeParse({
      serviceId: "svc-grounding",
      mode: "in_person",
      startUtc: "2026-12-07T04:30:00.000Z",
      visitorTimezone: "Asia/Kolkata",
      clientName: "Meera Raman",
      clientEmail: "meera@example.com",
      clientPhone: "+91 98400 12345",
      consentAccepted: false,
    });
    expect(res.success).toBe(false);
  });

  it("rejects enquiry with short message", () => {
    const res = enquirySchema.safeParse({
      name: "Meera",
      email: "meera@example.com",
      subject: "Question",
      message: "Hi",
    });
    expect(res.success).toBe(false);
  });
});
