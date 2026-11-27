import { NextRequest, NextResponse } from "next/server";
import { addMinutes, parseISO } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
import { bookingRequestSchema } from "@/lib/validators";
import { getAvailabilityConfig, getServiceById } from "@/lib/content";
import { getAvailableSlots } from "@/lib/availability";
import { appendAuditLog, createBookingRecord, listBookings } from "@/lib/storage";
import { sendEmail } from "@/lib/notify";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = bookingRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid booking details.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    // Honeypot check
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: true, reference: "SRN-000000" });
    }

    const service = getServiceById(data.serviceId);
    if (!service) {
      return NextResponse.json({ error: "Selected service not found." }, { status: 404 });
    }

    if (service.mode !== "both" && service.mode !== data.mode) {
      return NextResponse.json(
        { error: "Selected mode is not available for this session." },
        { status: 400 }
      );
    }

    const config = getAvailabilityConfig();
    const existingBookings = await listBookings();
    const startDate = parseISO(data.startUtc);
    const visitorDateStr = formatInTimeZone(startDate, data.visitorTimezone, "yyyy-MM-dd");

    // Re-verify slot availability
    const availableSlots = getAvailableSlots({
      service,
      config,
      existingBookings,
      startDateStr: visitorDateStr,
      days: 1,
      visitorTimezone: data.visitorTimezone,
    });

    const isStillAvailable = availableSlots.some(
      (s) => s.startUtc === startDate.toISOString()
    );
    if (!isStillAvailable) {
      return NextResponse.json(
        {
          error:
            "This time slot was just requested by someone else. Please pick another time.",
        },
        { status: 409 }
      );
    }

    const endUtc = addMinutes(startDate, service.durationMinutes).toISOString();

    const record = await createBookingRecord({
      serviceId: service.id,
      serviceName: service.name,
      mode: data.mode,
      durationMinutes: service.durationMinutes,
      priceInr: service.priceInr,
      priceUsd: service.priceUsd,
      startUtc: startDate.toISOString(),
      endUtc,
      bufferBefore: service.bufferBefore,
      bufferAfter: service.bufferAfter,
      visitorTimezone: data.visitorTimezone,
      clientName: data.clientName,
      clientEmail: data.clientEmail,
      clientPhone: data.clientPhone,
      reason: data.reason,
    });

    const formattedVisitorTime = formatInTimeZone(
      startDate,
      data.visitorTimezone,
      "EEEE, d MMMM yyyy · h:mm a zzz"
    );
    const formattedIstTime = formatInTimeZone(
      startDate,
      config.practitionerTimezone,
      "EEEE, d MMMM yyyy · h:mm a 'IST'"
    );

    await Promise.all([
      sendEmail({
        to: data.clientEmail,
        subject: `Serenia Booking Request Received (${record.reference})`,
        text: `Namaste ${data.clientName},\n\nThank you for requesting a ${service.name} (${data.mode === "in_person" ? "In-person, Chennai" : "Distance"}) session at Serenia.\n\nRequested time: ${formattedVisitorTime}\nReference: ${record.reference}\n\nDr. Merlet will review and confirm your slot within a few hours with payment details.\n\nComplementary care notice: Reiki is a gentle relaxation practice and is not a substitute for medical diagnosis or treatment.\n\nWarmly,\nSerenia Reiki Healing Centre`,
      }),
      sendEmail({
        to: process.env.HEALER_EMAIL || "anaya@serenia.in",
        subject: `New V1 Booking Request: ${data.clientName} — ${service.name}`,
        text: `New booking request (${record.reference})\nClient: ${data.clientName}\nEmail: ${data.clientEmail}\nWhatsApp: ${data.clientPhone}\nService: ${service.name} (${data.mode})\nTime (IST): ${formattedIstTime}\nReason: ${data.reason || "None provided"}`,
      }),
      appendAuditLog({
        actor: data.clientEmail,
        action: "create_booking_request",
        entity: "booking",
        entityId: record.id,
        details: `${service.name} at ${formattedIstTime}`,
      }),
    ]);

    return NextResponse.json({ ok: true, booking: record }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit booking request right now. Please try again." },
      { status: 500 }
    );
  }
}
