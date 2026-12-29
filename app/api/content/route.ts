import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getContent, saveContent } from "@/lib/store";
import { isSameOrigin } from "@/lib/security";

export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json(await getContent());
}
export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || !body.hero || !body.contact) {
    return NextResponse.json({ error: "بيانات غير صالحة" }, { status: 400 });
  }
  const saved = await saveContent(body);
  revalidatePath("/");
  return NextResponse.json({ ok: true, persisted: saved,
    note: saved ? undefined : "Blob store not configured — changes not persisted" });
}
