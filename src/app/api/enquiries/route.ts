import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validators";
import { appendAuditLog, createEnquiryRecord } from "@/lib/storage";
import { sendEmail } from "@/lib/notify";

// Simple in-memory rate limit for V1 contact form
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 5;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check your form entries." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const record = await createEnquiryRecord({
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
    });

    await Promise.all([
      sendEmail({
        to: process.env.HEALER_EMAIL || "anaya@serenia.in",
        subject: `New Serenia Enquiry: ${data.subject}`,
        text: `From: ${data.name} (${data.email})\nPhone: ${data.phone || "N/A"}\n\n${data.message}`,
      }),
      sendEmail({
        to: data.email,
        subject: "We received your message — Serenia Reiki Healing Centre",
        text: `Namaste ${data.name},\n\nThank you for reaching out about "${data.subject}". Dr. Merlet will reply within 24 hours.\n\nWarmly,\nSerenia Reiki Healing Centre`,
      }),
      appendAuditLog({
        actor: data.email,
        action: "submit_enquiry",
        entity: "enquiry",
        entityId: record.id,
        details: data.subject,
      }),
    ]);

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to send your enquiry right now." },
      { status: 500 }
    );
  }
}
