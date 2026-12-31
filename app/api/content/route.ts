import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getContent, saveContent } from "@/lib/store";
import { isSameOrigin } from "@/lib/security";
import { isAdminRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json(await getContent());
}
export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (Number(req.headers.get("content-length") || 0) > 1024 * 1024) {
    return NextResponse.json({ error: "payload too large" }, { status: 413 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || !body.hero || !body.contact) {
    return NextResponse.json({ error: "بيانات غير صالحة" }, { status: 400 });
  }
  const saved = await saveContent(body);
  revalidateTag("site-content");
  revalidatePath("/");
  revalidatePath("/en");
  return NextResponse.json({ ok: true, persisted: saved,
    note: saved ? undefined : "Blob store not configured — changes not persisted" });
}
