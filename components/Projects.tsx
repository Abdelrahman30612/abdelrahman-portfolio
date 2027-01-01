"use client";
import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/lib/content";
import { dict, Lang } from "@/lib/i18n";

export default function Projects({ projects, lang = "ar" }: { projects: Project[]; lang?: Lang }) {
  const t = dict[lang];
  const [filter, setFilter] = useState<"all" | "web" | "sys">("all");
  const featured = projects.filter((p) => p.featured);
  const hasMore = projects.some((p) => !p.featured);
  const rest = projects.filter((p) => !p.featured && (filter === "all" || p.category === filter));
  const card = (p: Project, feat: boolean) => (
    <article className="proj" key={p.title}>
      <div className="thumb">
        {p.image ? <Image src={p.image} alt={lang === "en" ? `Screenshot of ${p.title}${p.tags.length ? ` — built with ${p.tags.join(", ")}` : ""}` : `لقطة شاشة من ${p.title}${p.tags.length ? ` — مبني بـ ${p.tags.join("، ")}` : ""}`} width={1280} height={800} sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 820px) calc(50vw - 32px), 505px" quality={70} loading="lazy" />
          : <span className="type" aria-hidden="true">{p.title}</span>}
      </div>
      <div className="body">
        {feat && <span className="feat-tag" lang="en">Featured Project</span>}
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="tags">{p.tags.map((x) => <span key={x}>{x}</span>)}</div>
        {(p.liveUrl || p.githubUrl || p.title.includes("شفاء")) && (
          <div className="proj-links">
            {p.title.includes("شفاء") && (
              <a className="btn ghost small-btn" href={lang === "en" ? "/en/projects/shifa" : "/projects/shifa"} aria-label={`${p.title} — ${lang === "en" ? "Case study" : "دراسة الحالة"}`}>
                {lang === "en" ? "Case study" : "دراسة الحالة"}
              </a>
            )}
            {(p.githubUrl?.includes("volt-store") || p.title.includes("Volt Store")) && (
              <a className="btn ghost small-btn" href={lang === "en" ? "/en/projects/volt-store" : "/projects/volt-store"} aria-label={`${p.title} — ${lang === "en" ? "Case study" : "دراسة الحالة"}`}>
                {lang === "en" ? "Case study" : "دراسة الحالة"}
              </a>
            )}
            {p.githubUrl?.includes("shipping-management-system") && (
              <a className="btn ghost small-btn" href={lang === "en" ? "/en/projects/shiptrack" : "/projects/shiptrack"} aria-label={`${p.title} — ${lang === "en" ? "Case study" : "دراسة الحالة"}`}>
                {lang === "en" ? "Case study" : "دراسة الحالة"}
              </a>
            )}
            {p.liveUrl && <a className="btn small-btn" href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} — ${t.live.replace(" ↗", "")} ${lang === "en" ? "(opens in a new tab)" : "(يفتح في تبويب جديد)"}`}>{t.live}</a>}
            {p.githubUrl && <a className="btn ghost small-btn" href={p.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} — GitHub ${lang === "en" ? "(opens in a new tab)" : "(يفتح في تبويب جديد)"}`}>{t.github}</a>}
          </div>
        )}
      </div>
    </article>
  );
  return (
    <>
      <div className="proj-grid">{featured.map((p) => card(p, true))}</div>
      {hasMore && (
        <>
          <h3 style={{ marginTop: 48, fontSize: "1.5rem" }} className="en">{t.moreProjects}</h3>
          <p className="lead">{t.moreLead}</p>
          <div className="filters" role="group" aria-label={lang === "en" ? "Filter projects by type" : "فلترة المشاريع حسب النوع"}>
            {([["all", t.filterAll], ["web", t.filterWeb], ["sys", t.filterSys]] as const).map(([v, label]) => (
              <button key={v} type="button" className={filter === v ? "on" : ""} aria-pressed={filter === v} aria-controls="more-projects-grid" onClick={() => setFilter(v)}>{label}</button>
            ))}
          </div>
          <p className="sr-only" role="status">{lang === "en" ? `${rest.length} projects shown` : `يُعرض الآن ${rest.length} مشروعًا`}</p>
          <div className="proj-grid" id="more-projects-grid">{rest.map((p) => card(p, false))}</div>
        </>
      )}
    </>
  );
}
