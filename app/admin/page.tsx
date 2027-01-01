"use client";
import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteContent, ContactMessage } from "@/lib/content";

const TABS = ["الهيرو", "النبذة", "الخبرة", "المهارات", "المشاريع", "الخدمات", "الكارير", "آراء العملاء", "التواصل", "الألوان والأقسام", "الرسائل"] as const;

function F({ label, value, onChange, area }: {
  label: string; value: string; onChange: (v: string) => void; area?: boolean;
}) {
  const id = useId();
  return (
  <>
    <label htmlFor={id}>{label}</label>
    {area
      ? <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} />
      : <input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} />}
  </>
  );
}

function ImageField({ label, value, onChange }: {
  label: string; value: string; onChange: (v: string) => void;
}) {
  const [upStatus, setUpStatus] = useState("");
  async function upload(file: File | undefined) {
    if (!file) return;
    setUpStatus("بيرفع الصورة…");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) { onChange(data.url); setUpStatus("اترفعت ✓ — دوس حفظ عشان تثبت"); }
      else setUpStatus(data.error || "فشل الرفع");
    } catch { setUpStatus("فشل الرفع — اتأكد من النت"); }
  }
  return (
    <>
      <F label={label} value={value} onChange={onChange} />
      <input type="file" aria-label={`رفع صورة: ${label}`} accept="image/png,image/jpeg,image/webp,image/gif,image/avif" onChange={(e) => upload(e.target.files?.[0])} />
      {upStatus && <p className="upload-note" role="status">{upStatus}</p>}
    </>
  );
}

export default function Admin() {
  const [c, setC] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]>("الهيرو");
  const [status, setStatus] = useState("");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/content").then((r) => r.json()).then(setC);
    fetch("/api/messages").then((r) => {
      if (r.status === 401) { router.push("/admin/login"); return []; }
      return r.json();
    }).then(setMessages).catch(() => {});
  }, []);

  if (!c) return <div className="admin" aria-busy="true"><p role="status">بيحمّل…</p></div>;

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
          <a className="small" href="/" target="_blank" rel="noopener noreferrer" aria-label="شوف الموقع (يفتح في تبويب جديد)">شوف الموقع <span aria-hidden="true">↗</span></a>
          <button className="small danger" onClick={logout}>تسجيل خروج</button>
        </div>
      </div>
      <p style={{ color: "var(--mut)" }}>عدّل أي جزء ودوس حفظ — التعديل بيظهر في الموقع على طول.</p>

      <div className="tabs" role="group" aria-label="أقسام الداش بورد">
        {TABS.map((t) => (
          <button key={t} type="button" className={tab === t ? "on" : ""} aria-pressed={tab === t} onClick={() => setTab(t)}>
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
        <ImageField label="الصورة الشخصية (رابط أو ارفع صورة)" value={c.hero.portrait} onChange={(v) => set((d) => { d.hero.portrait = v; })} />
        <F label="زرار أساسي" value={c.hero.primaryCta} onChange={(v) => set((d) => { d.hero.primaryCta = v; })} />
        <F label="زرار ثانوي" value={c.hero.secondaryCta} onChange={(v) => set((d) => { d.hero.secondaryCta = v; })} />
        <F label="نص زرار تحميل الـCV" value={c.hero.cvLabel} onChange={(v) => set((d) => { d.hero.cvLabel = v; })} />
        <F label="رابط ملف الـCV" value={c.hero.cvUrl} onChange={(v) => set((d) => { d.hero.cvUrl = v; })} />
        <h2 style={{ marginTop: 26, fontSize: "1.17rem" }}>النسخة الإنجليزية (Hero)</h2>
        <F label="Greeting (EN)" value={c.hero.greetingEn ?? ""} onChange={(v) => set((d) => { d.hero.greetingEn = v; })} />
        <F label="Name (EN)" value={c.hero.nameEn ?? ""} onChange={(v) => set((d) => { d.hero.nameEn = v; })} />
        <F label="Headline (EN)" value={c.hero.headlineEn ?? ""} onChange={(v) => set((d) => { d.hero.headlineEn = v; })} />
        <F label="Headline accent (EN)" value={c.hero.headlineAccentEn ?? ""} onChange={(v) => set((d) => { d.hero.headlineAccentEn = v; })} />
        <F label="Description (EN)" area value={c.hero.descriptionEn ?? ""} onChange={(v) => set((d) => { d.hero.descriptionEn = v; })} />
        <F label="Primary CTA (EN)" value={c.hero.primaryCtaEn ?? ""} onChange={(v) => set((d) => { d.hero.primaryCtaEn = v; })} />
        <F label="Secondary CTA (EN)" value={c.hero.secondaryCtaEn ?? ""} onChange={(v) => set((d) => { d.hero.secondaryCtaEn = v; })} />
        <F label="CV button (EN)" value={c.hero.cvLabelEn ?? ""} onChange={(v) => set((d) => { d.hero.cvLabelEn = v; })} />
      </>)}

      {tab === "النبذة" && (<>
        <F label="العنوان (إنجليزي)" value={c.about.titleEn} onChange={(v) => set((d) => { d.about.titleEn = v; })} />
        <F label="الجزء المميز" value={c.about.titleAccent} onChange={(v) => set((d) => { d.about.titleAccent = v; })} />
        <F label="المقدمة" area value={c.about.intro} onChange={(v) => set((d) => { d.about.intro = v; })} />
        <F label="النبذة الكاملة" area value={c.about.body} onChange={(v) => set((d) => { d.about.body = v; })} />
        <F label="Intro (EN)" area value={c.about.introEn ?? ""} onChange={(v) => set((d) => { d.about.introEn = v; })} />
        <F label="About body (EN)" area value={c.about.bodyEn ?? ""} onChange={(v) => set((d) => { d.about.bodyEn = v; })} />
        <h2 style={{ marginTop: 26, fontSize: "1.17rem" }}>الإحصائيات</h2>
                <button className="small" onClick={() => set((d) => { d.about.stats.unshift({ value: "0", label: "جديد" }); })}>+ إضافة إحصائية</button>

        {c.about.stats.map((s, i) => (
          <div className="item" key={i}>
            <F label="الرقم" value={s.value} onChange={(v) => set((d) => { d.about.stats[i].value = v; })} />
            <F label="الوصف" value={s.label} onChange={(v) => set((d) => { d.about.stats[i].label = v; })} />
            <F label="Label (EN)" value={s.labelEn ?? ""} onChange={(v) => set((d) => { d.about.stats[i].labelEn = v; })} />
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
          d.projects.unshift({ title: "مشروع جديد", description: "", category: "web", featured: false, image: "", tags: [], liveUrl: "", githubUrl: "" });
        })}>+ إضافة مشروع</button>

        {c.projects.map((p, i) => (
          <div className="item" key={i}>
            <F label="اسم المشروع" value={p.title} onChange={(v) => set((d) => { d.projects[i].title = v; })} />
            <F label="الوصف" area value={p.description} onChange={(v) => set((d) => { d.projects[i].description = v; })} />
            <label htmlFor={`project-category-${i}`}>التصنيف</label>
            <select id={`project-category-${i}`} value={p.category} onChange={(e) => set((d) => { d.projects[i].category = e.target.value as "web" | "sys"; })}>
              <option value="web">موقع / منصة</option>
              <option value="sys">نظام إدارة</option>
            </select>
            <label className="row" style={{ gap: 8 }}>
              <input type="checkbox" checked={p.featured}
                onChange={(e) => set((d) => { d.projects[i].featured = e.target.checked; })} />
              مشروع مميز (Featured)
            </label>
            <ImageField label="صورة المشروع (رابط أو ارفع صورة)" value={p.image} onChange={(v) => set((d) => { d.projects[i].image = v; })} />
            <F label="رابط اللايف (اختياري)" value={p.liveUrl ?? ""} onChange={(v) => set((d) => { d.projects[i].liveUrl = v; })} />
            <F label="رابط GitHub (اختياري)" value={p.githubUrl ?? ""} onChange={(v) => set((d) => { d.projects[i].githubUrl = v; })} />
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

      {tab === "الكارير" && (<>
        <p style={{ color: "var(--mut)" }}>أماكن الشغل اللي اشتغلت فيها. القسم بيظهر في الموقع بس لما يكون فيه مكان شغل واحد على الأقل، ولو فاضي بيختفي.</p>
                <button className="small" onClick={() => set((d) => { d.leadership.unshift({ role: "", title: "مكان شغل جديد", description: "" }); })}>+ إضافة مكان شغل</button>

        {c.leadership.map((l, i) => (
          <div className="item" key={i}>
            <F label="المسمى الوظيفي" value={l.role} onChange={(v) => set((d) => { d.leadership[i].role = v; })} />
            <F label="جهة الشغل" value={l.title} onChange={(v) => set((d) => { d.leadership[i].title = v; })} />
            <F label="الوصف" area value={l.description} onChange={(v) => set((d) => { d.leadership[i].description = v; })} />
            {listControls(c.leadership, i, function (a) { (this as SiteContent).leadership = a; })}
          </div>
        ))}
      </>)}

      {tab === "آراء العملاء" && (<>
        <p style={{ color: "var(--mut)" }}>القسم بيظهر في الموقع بس لما يكون فيه رأي واحد على الأقل.</p>
        <button className="small" onClick={() => set((d) => { d.testimonials.unshift({ name: "", role: "", text: "" }); })}>+ إضافة رأي عميل</button>

        {c.testimonials.map((tm, i) => (
          <div className="item" key={i}>
            <F label="اسم العميل" value={tm.name} onChange={(v) => set((d) => { d.testimonials[i].name = v; })} />
            <F label="الدور / الشركة" value={tm.role} onChange={(v) => set((d) => { d.testimonials[i].role = v; })} />
            <F label="نص الرأي" area value={tm.text} onChange={(v) => set((d) => { d.testimonials[i].text = v; })} />
            {listControls(c.testimonials, i, function (a) { (this as SiteContent).testimonials = a; })}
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
        <h2 style={{ fontSize: "1.17rem" }}>ألوان الموقع</h2>
        {([["accent", "اللون الأساسي"], ["accentDark", "اللون الغامق"], ["accentLight", "اللون الفاتح"]] as const).map(([key, label]) => (
          <div className="row" key={key} style={{ marginTop: 14 }}>
            <input type="color" aria-label={label} value={c.theme[key]}
              onChange={(e) => set((d) => { d.theme[key] = e.target.value; })}
              style={{ width: 56, height: 40, border: "none", background: "none", cursor: "pointer" }} />
            <span>{label}: <span className="en">{c.theme[key]}</span></span>
          </div>
        ))}
        <h2 style={{ marginTop: 30, fontSize: "1.17rem" }}>إظهار / إخفاء الأقسام</h2>
        {([["about", "النبذة"], ["experience", "الخبرة"], ["skills", "المهارات"], ["projects", "المشاريع"],
           ["services", "الخدمات"], ["leadership", "الكارير (أماكن الشغل)"], ["testimonials", "آراء العملاء"], ["contact", "التواصل"]] as const).map(([key, label]) => (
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
        {status && <span className="accent" role="status">{status}</span>}
      </div>
    </div>
  );
}
