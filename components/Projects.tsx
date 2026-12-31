"use client";
import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/lib/content";
import { dict, Lang } from "@/lib/i18n";

export default function Projects({ projects, lang = "ar" }: { projects: Project[]; lang?: Lang }) {
  const t = dict[lang];
  const [filter, setFilter] = useState<"all" | "web" | "sys">("all");
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured && (filter === "all" || p.category === filter));
  const card = (p: Project, feat: boolean) => (
    <article className="proj" key={p.title}>
      <div className="thumb">
        {p.image ? <Image src={p.image} alt={lang === "en" ? `Screenshot of ${p.title}${p.tags.length ? ` — built with ${p.tags.join(", ")}` : ""}` : `لقطة شاشة من ${p.title}${p.tags.length ? ` — مبني بـ ${p.tags.join("، ")}` : ""}`} width={1280} height={800} sizes="(max-width: 900px) 100vw, 560px" loading="lazy" />
          : <span className="type">{p.title}</span>}
      </div>
      <div className="body">
        {feat && <span className="feat-tag">Featured Project</span>}
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="tags">{p.tags.map((x) => <span key={x}>{x}</span>)}</div>
        {(p.liveUrl || p.githubUrl) && (
          <div className="proj-links">
            {p.liveUrl && <a className="btn small-btn" href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} — ${t.live}`}>{t.live}</a>}
            {p.githubUrl && <a className="btn ghost small-btn" href={p.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} — GitHub`}>{t.github}</a>}
          </div>
        )}
      </div>
    </article>
  );
  return (
    <>
      <div className="proj-grid">{featured.map((p) => card(p, true))}</div>
      <h3 style={{ marginTop: 48, fontSize: "1.5rem" }} className="en">{t.moreProjects}</h3>
      <p className="lead">{t.moreLead}</p>
      <div className="filters">
        {([["all", t.filterAll], ["web", t.filterWeb], ["sys", t.filterSys]] as const).map(([v, label]) => (
          <button key={v} className={filter === v ? "on" : ""} onClick={() => setFilter(v)}>{label}</button>
        ))}
      </div>
      <div className="proj-grid">{rest.map((p) => card(p, false))}</div>
    </>
  );
}
