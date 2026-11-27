import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (secret) {
    const headerSecret = request.headers.get("x-sanity-webhook-secret");
    if (headerSecret !== secret) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
    }
  }

  revalidatePath("/");
  revalidatePath("/sessions");
  revalidatePath("/blog");
  revalidatePath("/faq");
  revalidatePath("/stories");
  revalidatePath("/gallery");
  revalidatePath("/courses");

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
