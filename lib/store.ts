import { put, list } from "@vercel/blob";
import { unstable_cache } from "next/cache";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";
import { seedContent, SiteContent, ContactMessage } from "./content";

const hasBlob = () => !!process.env.BLOB_READ_WRITE_TOKEN;

async function readJson<T>(name: string): Promise<T | null> {
  if (!hasBlob()) return null;
  try {
    const { blobs } = await list({ prefix: name });
    const blob = blobs.find((b) => b.pathname === name);
    if (!blob) return null;
    const res = await fetch(blob.url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch { return null; }
}

async function writeJson(name: string, data: unknown): Promise<boolean> {
  if (!hasBlob()) return false;
  await put(name, JSON.stringify(data), {
    access: "public", contentType: "application/json",
    addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 0,
  });
  return true;
}

function normalize(stored: Partial<SiteContent>): SiteContent {
  const c: SiteContent = {
    ...seedContent,
    ...stored,
    theme: { ...seedContent.theme, ...(stored.theme ?? {}) },
    sections: { ...seedContent.sections, ...(stored.sections ?? {}) },
    hero: { ...seedContent.hero, ...(stored.hero ?? {}) },
    about: { ...seedContent.about, ...(stored.about ?? {}) },
    skillsIntro: { ...seedContent.skillsIntro, ...(stored.skillsIntro ?? {}) },
    servicesIntro: { ...seedContent.servicesIntro, ...(stored.servicesIntro ?? {}) },
    // Official domain email always wins over any older stored address.
    contact: { ...seedContent.contact, ...(stored.contact ?? {}), email: seedContent.contact.email },
    // Career: volunteering entries were removed (2027-01-01). Filter the
    // old stored copies out by keyword (titles varied over time, so exact
    // matching missed some), but keep anything added later from the
    // dashboard so the section reappears once it has real entries.
    leadership: (stored.leadership ?? seedContent.leadership).filter((l) => {
      const haystack = `${l.role ?? ""} ${l.title ?? ""}`.toLowerCase();
      const volunteering = [
        "hult", "هالت",
        "eelu branch", "student branch", "eelu menoufia", "eelu-mnf", "eelu mnf", "فرع الجامعة", "فرع eelu",
        "uccd", "gdg", "google developer",
        "yly", "innovation", "الابتكار",
        "microsoft", "aiesec", "aiec",
      ];
      return !volunteering.some((k) => haystack.includes(k));
    }),
    projects: (() => {
      const removed = ["Abrazeq", "نظام إدارة كافيه", "نظام إدارة صيدلية", "مواقع بورتفوليو لعملاء", "معمارية قاعدة بيانات هايبر ماركت"];
      const mapped = (stored.projects ?? seedContent.projects).filter((p) => !removed.some((r) => p.title.includes(r))).map((p) => {
        const base = { liveUrl: "", githubUrl: "", ...p };
        if (base.title.includes("شحن") && !base.liveUrl) {
          return { ...base, title: "ShipTrack — نظام إدارة شحن", description: "نظام إدارة شحن وتتبع شحنات كامل: داش بورد وإحصائيات، إدارة طلبات الشحن بحثًا وفلترة، وصفحة تتبع برقم الشحنة — مبني بـ Next.js وTypeScript.", featured: true, image: "/images/shiptrack.jpg", tags: ["Next.js", "TypeScript", "Logistics"], liveUrl: "https://shipping-management-system-navy.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/shipping-management-system" };
        }
        const seed = seedContent.projects.find((sp) => sp.title === base.title);
        if (seed) return { ...base, liveUrl: base.liveUrl || seed.liveUrl || "", githubUrl: base.githubUrl || seed.githubUrl || "" };
        return base;
      });
      const seedBy = (name: string) => seedContent.projects.find((p) => p.title.includes(name))!;
      if (!mapped.some((p) => p.title.includes("شفاء"))) mapped.unshift({ liveUrl: "", githubUrl: "", ...seedBy("شفاء") });
      if (!mapped.some((p) => p.title.includes("YourTrip"))) mapped.unshift({ liveUrl: "", githubUrl: "", ...seedBy("YourTrip") });
      if (!mapped.some((p) => p.title.includes("Volt Store"))) mapped.unshift({ liveUrl: "", githubUrl: "", ...seedBy("Volt Store") });
      const rank = (t: string) => (t.includes("شفاء") ? 0 : t.includes("YourTrip") ? 1 : t.includes("Volt Store") ? 2 : t.includes("ShipTrack") ? 3 : 4);
      return mapped.sort((a, b) => rank(a.title) - rank(b.title));
    })(),
    testimonials: stored.testimonials ?? [],
  };
  return c;
}
async function getContentUncached(): Promise<SiteContent> {
  const stored = await readJson<Partial<SiteContent>>("content.json");
  return stored ? normalize(stored) : seedContent;
}

// The homepage is dynamic, so without this every visit paid a Blob
// list()+fetch() round trip before first byte. Cache for 5 minutes;
// saving from the dashboard invalidates the tag immediately
// (see app/api/content/route.ts). Messages are never cached.
export const getContent = unstable_cache(getContentUncached, ["site-content"], {
  revalidate: 300,
  tags: ["site-content"],
});
export async function saveContent(c: SiteContent): Promise<boolean> {
  return writeJson("content.json", c);
}
// --- Contact messages: encrypted at rest ---------------------------------
// Blob store is public, so messages are stored AES-256-GCM encrypted in
// messages.enc.json; the public file is unreadable without SESSION_SECRET.
// NOTE: rotating SESSION_SECRET makes previously stored messages unreadable.
type EncryptedEnvelope = { v: 1; iv: string; tag: string; data: string };

function messageKey(): Buffer | null {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      console.error("SESSION_SECRET missing: refusing to handle contact messages in plaintext");
      return null;
    }
    return createHash("sha256").update("dev-only-messages-key").digest();
  }
  return createHash("sha256").update(`messages-encryption:${secret}`).digest();
}

function encryptMessages(messages: ContactMessage[]): EncryptedEnvelope | null {
  const key = messageKey();
  if (!key) return null;
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const data = Buffer.concat([
    cipher.update(JSON.stringify(messages), "utf8"),
    cipher.final(),
  ]);
  return {
    v: 1,
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
    data: data.toString("base64"),
  };
}

function decryptMessages(env: EncryptedEnvelope): ContactMessage[] | null {
  const key = messageKey();
  if (!key) return null;
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(env.iv, "base64"));
    decipher.setAuthTag(Buffer.from(env.tag, "base64"));
    const plain = Buffer.concat([
      decipher.update(Buffer.from(env.data, "base64")),
      decipher.final(),
    ]).toString("utf8");
    const parsed = JSON.parse(plain);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    console.error("Failed to decrypt stored contact messages");
    return null;
  }
}

export async function getMessages(): Promise<ContactMessage[]> {
  if (!messageKey()) return [];
  const enc = await readJson<EncryptedEnvelope>("messages.enc.json");
  if (enc?.v === 1) return decryptMessages(enc) ?? [];
  // Legacy plaintext file from before encryption; migrated on next write.
  return (await readJson<ContactMessage[]>("messages.json")) ?? [];
}

export async function addMessage(m: ContactMessage): Promise<boolean> {
  const all = await getMessages();
  all.unshift(m);
  const envelope = encryptMessages(all.slice(0, 500));
  if (!envelope) return false; // fail closed: never store plaintext
  const saved = await writeJson("messages.enc.json", envelope);
  if (saved) {
    // Wipe any legacy plaintext copy now that encrypted storage succeeded.
    await writeJson("messages.json", []).catch(() => false);
  }
  return saved;
}
