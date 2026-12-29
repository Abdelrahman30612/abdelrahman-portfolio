"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteContent, ContactMessage } from "@/lib/content";

const TABS = ["الهيرو", "النبذة", "الخبرة", "المهارات", "المشاريع", "الخدمات", "القيادة", "التواصل", "الألوان والأقسام", "الرسائل"] as const;

export default function Admin() {
  const [c, setC] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]>("الهيرو");
  const [status, setStatus] = useState("");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/content").then((r) => r.json()).then(setC);
    fetch("/api/messages").then((r) => r.json()).then(setMessages).catch(() => {});
  }, []);

  if (!c) return <div className="admin"><p>بيحمّل…</p></div>;

  const set = (fn: (draft: SiteContent) => void) => {
    const next = structuredClone(c);
    fn(next);
    setC(next);
  };

  async function save() {
    setStatus("بيحفظ…");
    const res = await fetch("/api/content", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(c),
    });
    const data = await res.json().catch(() => ({}));
    setStatus(res.ok
      ? (data.persisted ? "اتحفظ وظهر في الموقع ✓" : "⚠️ اتحفظ مؤقتًا بس — فعّل Vercel Blob عشان الحفظ يثبت")
      : "حصلت مشكلة في الحفظ");
  }

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/admin/login");
  }

  const F = ({ label, value, onChange, area }: {
    label: string; value: string; onChange: (v: string) => void; area?: boolean;
  }) => (
    <>
      <label>{label}</label>
      {area
        ? <textarea value={value} onChange={(e) => onChange(e.target.value)} />
        : <input type="text" value={value} onChange={(e) => onChange(e.target.value)} />}
    </>
  );

  const listControls = <T,>(arr: T[], i: number, apply: (this: SiteContent, a: T[]) => void) => (
    <div className="row" style={{ marginTop: 14 }}>
      <button className="small" disabled={i === 0} onClick={() => set((d) => { const a = [...arr]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; apply.call(d, a); })}>↑ فوق</button>
      <button className="small" disabled={i === arr.length - 1} onClick={() => set((d) => { const a = [...arr]; [a[i + 1], a[i]] = [a[i], a[i + 1]]; apply.call(d, a); })}>↓ تحت</button>
      <button className="small danger" onClick={() => set((d) => apply.call(d, arr.filter((_, j) => j !== i)))}>حذف</button>
    </div>
  );

  return (
    <div className="admin">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h1>داش بورد الموقع</h1>
        <div className="row">
          <a className="small" href="/" target="_blank">شوف الموقع ↗</a>
          <button className="small danger" onClick={logout}>تسجيل خروج</button>
        </div>
      </div>
      <p style={{ color: "var(--mut)" }}>عدّل أي جزء ودوس حفظ — التعديل بيظهر في الموقع على طول.</p>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>
            {t}{t === "الرسائل" && messages.length ? ` (${messages.length})` : ""}
          </button>
        ))}
      </div>

      {tab === "الهيرو" && (<>
        <F label="التحية" value={c.hero.greeting} onChange={(v) => set((d) => { d.hero.greeting = v; })} />
        <F label="الاسم" value={c.hero.name} onChange={(v) => set((d) => { d.hero.name = v; })} />
        <F label="سطر الدور (إنجليزي)" value={c.hero.roleLine} onChange={(v) => set((d) => { d.hero.roleLine = v; })} />
        <F label="العنوان الرئيسي" value={c.hero.headline} onChange={(v) => set((d) => { d.hero.headline = v; })} />
        <F label="الجزء المميز من العنوان" value={c.hero.headlineAccent} onChange={(v) => set((d) => { d.hero.headlineAccent = v; })} />
        <F label="الوصف" area value={c.hero.description} onChange={(v) => set((d) => { d.hero.description = v; })} />
        <F label="رابط الصورة الشخصية" value={c.hero.portrait} onChange={(v) => set((d) => { d.hero.portrait = v; })} />
        <F label="زرار أساسي" value={c.hero.primaryCta} onChange={(v) => set((d) => { d.hero.primaryCta = v; })} />
        <F label="زرار ثانوي" value={c.hero.secondaryCta} onChange={(v) => set((d) => { d.hero.secondaryCta = v; })} />
      </>)}

      {tab === "النبذة" && (<>
        <F label="العنوان (إنجليزي)" value={c.about.titleEn} onChange={(v) => set((d) => { d.about.titleEn = v; })} />
        <F label="الجزء المميز" value={c.about.titleAccent} onChange={(v) => set((d) => { d.about.titleAccent = v; })} />
        <F label="المقدمة" area value={c.about.intro} onChange={(v) => set((d) => { d.about.intro = v; })} />
        <F label="النبذة الكاملة" area value={c.about.body} onChange={(v) => set((d) => { d.about.body = v; })} />
        <h3 style={{ marginTop: 26 }}>الإحصائيات</h3>
                <button className="small" onClick={() => set((d) => { d.about.stats.unshift({ value: "0", label: "جديد" }); })}>+ إضافة إحصائية</button>

        {c.about.stats.map((s, i) => (
          <div className="item" key={i}>
            <F label="الرقم" value={s.value} onChange={(v) => set((d) => { d.about.stats[i].value = v; })} />
            <F label="الوصف" value={s.label} onChange={(v) => set((d) => { d.about.stats[i].label = v; })} />
            {listControls(c.about.stats, i, function (a) { (this as SiteContent).about.stats = a; })}
          </div>
        ))}
        <F label="الشهادات (كل شهادة في سطر)" area value={c.about.certificates.join("\n")}
          onChange={(v) => set((d) => { d.about.certificates = v.split("\n").filter(Boolean); })} />
      </>)}

      {tab === "الخبرة" && (<>
                <button className="small" onClick={() => set((d) => { d.experience.unshift({ period: "", title: "خبرة جديدة", description: "" }); })}>+ إضافة خبرة</button>

        {c.experience.map((e, i) => (
          <div className="item" key={i}>
            <F label="الفترة" value={e.period} onChange={(v) => set((d) => { d.experience[i].period = v; })} />
            <F label="العنوان" value={e.title} onChange={(v) => set((d) => { d.experience[i].title = v; })} />
            <F label="الوصف" area value={e.description} onChange={(v) => set((d) => { d.experience[i].description = v; })} />
            {listControls(c.experience, i, function (a) { (this as SiteContent).experience = a; })}
          </div>
        ))}
      </>)}

      {tab === "المهارات" && (<>
        <F label="العنوان" value={c.skillsIntro.title} onChange={(v) => set((d) => { d.skillsIntro.title = v; })} />
        <F label="الجزء المميز" value={c.skillsIntro.titleAccent} onChange={(v) => set((d) => { d.skillsIntro.titleAccent = v; })} />
        <F label="الوصف" area value={c.skillsIntro.description} onChange={(v) => set((d) => { d.skillsIntro.description = v; })} />
        <F label="بادجات التقنيات (افصل بفاصلة)" area value={c.skillsIntro.badges.join(", ")}
          onChange={(v) => set((d) => { d.skillsIntro.badges = v.split(",").map((s) => s.trim()).filter(Boolean); })} />
                <button className="small" onClick={() => set((d) => { d.skillGroups.unshift({ title: "مجموعة جديدة", folder: "new/", description: "", skills: [] }); })}>+ إضافة مجموعة</button>

        {c.skillGroups.map((g, i) => (
          <div className="item" key={i}>
            <F label="اسم المجموعة" value={g.title} onChange={(v) => set((d) => { d.skillGroups[i].title = v; })} />
            <F label="الفولدر" value={g.folder} onChange={(v) => set((d) => { d.skillGroups[i].folder = v; })} />
            <F label="الوصف" area value={g.description} onChange={(v) => set((d) => { d.skillGroups[i].description = v; })} />
            <F label="المهارات (افصل بفاصلة)" area value={g.skills.join(", ")}
              onChange={(v) => set((d) => { d.skillGroups[i].skills = v.split(",").map((s) => s.trim()).filter(Boolean); })} />
            {listControls(c.skillGroups, i, function (a) { (this as SiteContent).skillGroups = a; })}
          </div>
        ))}
      </>)}

      {tab === "المشاريع" && (<>
                <button className="small" onClick={() => set((d) => {
          d.projects.unshift({ title: "مشروع جديد", description: "", category: "web", featured: false, image: "", tags: [] });
        })}>+ إضافة مشروع</button>

        {c.projects.map((p, i) => (
          <div className="item" key={i}>
            <F label="اسم المشروع" value={p.title} onChange={(v) => set((d) => { d.projects[i].title = v; })} />
            <F label="الوصف" area value={p.description} onChange={(v) => set((d) => { d.projects[i].description = v; })} />
            <label>التصنيف</label>
            <select value={p.category} onChange={(e) => set((d) => { d.projects[i].category = e.target.value as "web" | "sys"; })}>
              <option value="web">موقع / منصة</option>
              <option value="sys">نظام إدارة</option>
            </select>
            <label className="row" style={{ gap: 8 }}>
              <input type="checkbox" checked={p.featured}
                onChange={(e) => set((d) => { d.projects[i].featured = e.target.checked; })} />
              مشروع مميز (Featured)
            </label>
            <F label="رابط الصورة (اختياري)" value={p.image} onChange={(v) => set((d) => { d.projects[i].image = v; })} />
            <F label="التاجات (افصل بفاصلة)" value={p.tags.join(", ")}
              onChange={(v) => set((d) => { d.projects[i].tags = v.split(",").map((s) => s.trim()).filter(Boolean); })} />
            {listControls(c.projects, i, function (a) { (this as SiteContent).projects = a; })}
          </div>
        ))}
      </>)}

      {tab === "الخدمات" && (<>
        <F label="عنوان القسم (إنجليزي)" value={c.servicesIntro.titleEn} onChange={(v) => set((d) => { d.servicesIntro.titleEn = v; })} />
        <F label="وصف القسم" area value={c.servicesIntro.description} onChange={(v) => set((d) => { d.servicesIntro.description = v; })} />
                <button className="small" onClick={() => set((d) => { d.services.unshift({ titleEn: "New Service", title: "خدمة جديدة", description: "", tags: [] }); })}>+ إضافة خدمة</button>

        {c.services.map((s, i) => (
          <div className="item" key={i}>
            <F label="العنوان الإنجليزي" value={s.titleEn} onChange={(v) => set((d) => { d.services[i].titleEn = v; })} />
            <F label="العنوان" value={s.title} onChange={(v) => set((d) => { d.services[i].title = v; })} />
            <F label="الوصف" area value={s.description} onChange={(v) => set((d) => { d.services[i].description = v; })} />
            <F label="التاجات (افصل بفاصلة)" value={s.tags.join(", ")}
              onChange={(v) => set((d) => { d.services[i].tags = v.split(",").map((x) => x.trim()).filter(Boolean); })} />
            {listControls(c.services, i, function (a) { (this as SiteContent).services = a; })}
          </div>
        ))}
      </>)}

      {tab === "القيادة" && (<>
                <button className="small" onClick={() => set((d) => { d.leadership.unshift({ role: "", title: "دور جديد", description: "" }); })}>+ إضافة دور</button>

        {c.leadership.map((l, i) => (
          <div className="item" key={i}>
            <F label="الدور" value={l.role} onChange={(v) => set((d) => { d.leadership[i].role = v; })} />
            <F label="العنوان" value={l.title} onChange={(v) => set((d) => { d.leadership[i].title = v; })} />
            <F label="الوصف" area value={l.description} onChange={(v) => set((d) => { d.leadership[i].description = v; })} />
            {listControls(c.leadership, i, function (a) { (this as SiteContent).leadership = a; })}
          </div>
        ))}
      </>)}

      {tab === "التواصل" && (<>
        <F label="عنوان القسم" value={c.contact.titleEn} onChange={(v) => set((d) => { d.contact.titleEn = v; })} />
        <F label="الوصف" area value={c.contact.description} onChange={(v) => set((d) => { d.contact.description = v; })} />
        <F label="الإيميل" value={c.contact.email} onChange={(v) => set((d) => { d.contact.email = v; })} />
        <F label="رقم التليفون" value={c.contact.phone} onChange={(v) => set((d) => { d.contact.phone = v; })} />
        <F label="رقم واتساب (بكود الدولة، أرقام بس)" value={c.contact.whatsapp} onChange={(v) => set((d) => { d.contact.whatsapp = v; })} />
        <F label="رابط LinkedIn" value={c.contact.linkedin} onChange={(v) => set((d) => { d.contact.linkedin = v; })} />
        <F label="اسم LinkedIn المعروض" value={c.contact.linkedinLabel} onChange={(v) => set((d) => { d.contact.linkedinLabel = v; })} />
        <F label="الموقع" value={c.contact.location} onChange={(v) => set((d) => { d.contact.location = v; })} />
        <F label="الفوتر" value={c.footer} onChange={(v) => set((d) => { d.footer = v; })} />
      </>)}

      {tab === "الألوان والأقسام" && (<>
        <h3>ألوان الموقع</h3>
        {([["accent", "اللون الأساسي"], ["accentDark", "اللون الغامق"], ["accentLight", "اللون الفاتح"]] as const).map(([key, label]) => (
          <div className="row" key={key} style={{ marginTop: 14 }}>
            <input type="color" value={c.theme[key]}
              onChange={(e) => set((d) => { d.theme[key] = e.target.value; })}
              style={{ width: 56, height: 40, border: "none", background: "none", cursor: "pointer" }} />
            <span>{label}: <span className="en">{c.theme[key]}</span></span>
          </div>
        ))}
        <h3 style={{ marginTop: 30 }}>إظهار / إخفاء الأقسام</h3>
        {([["about", "النبذة"], ["experience", "الخبرة"], ["skills", "المهارات"], ["projects", "المشاريع"],
           ["services", "الخدمات"], ["leadership", "القيادة"], ["contact", "التواصل"]] as const).map(([key, label]) => (
          <label className="row" key={key} style={{ gap: 8 }}>
            <input type="checkbox" checked={c.sections[key]}
              onChange={(e) => set((d) => { d.sections[key] = e.target.checked; })} />
            {label}
          </label>
        ))}
      </>)}

      {tab === "الرسائل" && (<>
        {messages.length === 0 && <p style={{ color: "var(--mut)" }}>لسه مفيش رسائل وصلت من فورم التواصل.</p>}
        {messages.map((m) => (
          <div className="msg" key={m.id}>
            <b>{m.name}</b> — {m.type}
            <p>{m.message}</p>
            <small>{new Date(m.createdAt).toLocaleString("ar-EG")}</small>
          </div>
        ))}
      </>)}

      <div className="savebar">
        <button className="btn" onClick={save}>حفظ التعديلات</button>
        {status && <span className="accent">{status}</span>}
      </div>
    </div>
  );
}
