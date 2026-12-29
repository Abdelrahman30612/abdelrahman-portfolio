import { NextRequest, NextResponse } from "next/server";
import { getMessages, addMessage } from "@/lib/store";

export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json(await getMessages());
}
export async function POST(req: NextRequest) {
  const { name, type, message } = await req.json().catch(() => ({}));
  if (!name?.trim() || !message?.trim()) {
    return NextResponse.json({ error: "الاسم والرسالة مطلوبين" }, { status: 400 });
  }
  const saved = await addMessage({
    id: Date.now().toString(36), name: String(name).slice(0, 120),
    type: String(type || "").slice(0, 60), message: String(message).slice(0, 2000),
    createdAt: new Date().toISOString(),
  });
  return NextResponse.json({ ok: true, persisted: saved });
}
