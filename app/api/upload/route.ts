import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { isSameOrigin } from "@/lib/security";
import { isAdminRequest } from "@/lib/auth";

// Auth is enforced here at route level (admin_session cookie required).
// Only raster images are accepted: SVG is rejected outright because it can
// carry script (stored XSS when served from the public blob domain).
const ALLOWED: Record<string, string[]> = {
  "image/png": ["png"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/webp": ["webp"],
  "image/gif": ["gif"],
  "image/avif": ["avif"],
};

// Magic-byte signatures so a renamed file cannot sneak past MIME/extension.
function matchesSignature(type: string, b: Uint8Array): boolean {
  const starts = (...bytes: number[]) => bytes.every((v, i) => b[i] === v);
  const ascii = (from: number, text: string) =>
    [...text].every((ch, i) => b[from + i] === ch.charCodeAt(0));
  switch (type) {
    case "image/png": return starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
    case "image/jpeg": return starts(0xff, 0xd8, 0xff);
    case "image/gif": return ascii(0, "GIF8");
    case "image/webp": return ascii(0, "RIFF") && ascii(8, "WEBP");
    case "image/avif": return ascii(4, "ftyp") && (ascii(8, "avif") || ascii(8, "avis"));
    default: return false;
  }
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (Number(req.headers.get("content-length") || 0) > 9 * 1024 * 1024) {
    return NextResponse.json({ error: "الصورة أكبر من 8 ميجا" }, { status: 413 });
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
  const exts = ALLOWED[file.type];
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (!exts || !exts.includes(ext)) {
    return NextResponse.json(
      { error: "الصورة لازم تكون PNG أو JPG أو WebP أو GIF أو AVIF" },
      { status: 400 }
    );
  }
  if (file.size > 8 * 1024 * 1024) {
    return NextResponse.json({ error: "الصورة أكبر من 8 ميجا" }, { status: 400 });
  }
  const head = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  if (!matchesSignature(file.type, head)) {
    return NextResponse.json({ error: "محتوى الملف مش صورة صالحة" }, { status: 400 });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: "رفع الصور مش متفعل: فعّل Vercel Blob الأول (BLOB_READ_WRITE_TOKEN مش موجود)." },
      { status: 503 }
    );
  }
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
