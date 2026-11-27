import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

const DATA_DIR = path.join(process.cwd(), ".data");

export interface BookingRecord {
  id: string;
  reference: string;
  serviceId: string;
  serviceName: string;
  mode: "in_person" | "distance";
  durationMinutes: number;
  priceInr: number;
  priceUsd: number;
  startUtc: string;
  endUtc: string;
  bufferBefore: number;
  bufferAfter: number;
  visitorTimezone: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  reason: string;
  status: "pending" | "confirmed" | "declined";
  adminNote?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface AuditLogRecord {
  id: string;
  actor: string;
  action: string;
  entity: string;
  entityId: string;
  details: string;
  timestamp: string;
}

export interface EmailLogRecord {
  id: string;
  to: string;
  subject: string;
  body: string;
  provider: "resend" | "local-log";
  sentAt: string;
}

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, filename), "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonFile<T>(filename: string, data: T): Promise<void> {
  await ensureDir();
  await fs.writeFile(
    path.join(DATA_DIR, filename),
    JSON.stringify(data, null, 2),
    "utf-8"
  );
}

export async function listBookings(): Promise<BookingRecord[]> {
  const list = await readJsonFile<BookingRecord[]>("bookings.json", []);
  return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createBookingRecord(
  input: Omit<BookingRecord, "id" | "reference" | "status" | "createdAt" | "updatedAt">
): Promise<BookingRecord> {
  const list = await listBookings();
  const now = new Date().toISOString();
  const shortCode = crypto.randomBytes(3).toString("hex").toUpperCase();
  const record: BookingRecord = {
    ...input,
    id: crypto.randomUUID(),
    reference: `SRN-${shortCode}`,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };
  list.unshift(record);
  await writeJsonFile("bookings.json", list);
  return record;
}

export async function updateBookingStatus(
  id: string,
  status: "confirmed" | "declined",
  adminNote?: string
): Promise<BookingRecord | null> {
  const list = await listBookings();
  const idx = list.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  list[idx] = {
    ...list[idx],
    status,
    adminNote: adminNote ?? list[idx].adminNote,
    updatedAt: new Date().toISOString(),
  };
  await writeJsonFile("bookings.json", list);
  return list[idx];
}

export async function listEnquiries(): Promise<EnquiryRecord[]> {
  const list = await readJsonFile<EnquiryRecord[]>("enquiries.json", []);
  return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createEnquiryRecord(
  input: Omit<EnquiryRecord, "id" | "createdAt">
): Promise<EnquiryRecord> {
  const list = await listEnquiries();
  const record: EnquiryRecord = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  list.unshift(record);
  await writeJsonFile("enquiries.json", list);
  return record;
}

export async function addNewsletterSubscriber(email: string): Promise<void> {
  const list = await readJsonFile<{ email: string; subscribedAt: string }[]>(
    "newsletter.json",
    []
  );
  if (!list.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
    list.push({ email: email.toLowerCase(), subscribedAt: new Date().toISOString() });
    await writeJsonFile("newsletter.json", list);
  }
}

export async function appendAuditLog(
  entry: Omit<AuditLogRecord, "id" | "timestamp">
): Promise<void> {
  const logs = await readJsonFile<AuditLogRecord[]>("audit_log.json", []);
  logs.unshift({
    ...entry,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  });
  await writeJsonFile("audit_log.json", logs.slice(0, 200));
}

export async function appendEmailLog(
  entry: Omit<EmailLogRecord, "id" | "sentAt">
): Promise<void> {
  const logs = await readJsonFile<EmailLogRecord[]>("emails.json", []);
  logs.unshift({
    ...entry,
    id: crypto.randomUUID(),
    sentAt: new Date().toISOString(),
  });
  await writeJsonFile("emails.json", logs.slice(0, 200));
}
