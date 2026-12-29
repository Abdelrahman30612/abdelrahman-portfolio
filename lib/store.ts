import { put, list } from "@vercel/blob";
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
    contact: { ...seedContent.contact, ...(stored.contact ?? {}) },
    projects: (stored.projects ?? seedContent.projects).map((p) => ({ liveUrl: "", githubUrl: "", ...p })),
    testimonials: stored.testimonials ?? [],
  };
  return c;
}
export async function getContent(): Promise<SiteContent> {
  const stored = await readJson<Partial<SiteContent>>("content.json");
  return stored ? normalize(stored) : seedContent;
}
export async function saveContent(c: SiteContent): Promise<boolean> {
  return writeJson("content.json", c);
}
export async function getMessages(): Promise<ContactMessage[]> {
  return (await readJson<ContactMessage[]>("messages.json")) ?? [];
}
export async function addMessage(m: ContactMessage): Promise<boolean> {
  const all = await getMessages();
  all.unshift(m);
  return writeJson("messages.json", all.slice(0, 500));
}
