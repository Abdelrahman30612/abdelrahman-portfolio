import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";

// Auth is enforced by middleware (admin_session cookie required for /api/upload).
export async function POST(req: NextRequest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: "رفع الصور مش متفعل: فعّل Vercel Blob الأول (BLOB_READ_WRITE_TOKEN مش موجود)." },
      { status: 503 }
    );
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "مفيش ملف مرفوع" }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "الملف لازم يكون صورة" }, { status: 400 });
  }
  if (file.size > 8 * 1024 * 1024) {
    return NextResponse.json({ error: "الصورة أكبر من 8 ميجا" }, { status: 400 });
  }
  const ext = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "") || "png";
  const pathname = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  try {
    const blob = await put(pathname, file, {
      access: "public",
      contentType: file.type,
      addRandomSuffix: false,
    });
    return NextResponse.json({ url: blob.url });
  } catch {
    return NextResponse.json({ error: "فشل رفع الصورة على Vercel Blob" }, { status: 502 });
  }
}
