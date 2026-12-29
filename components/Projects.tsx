"use client";
import { useState } from "react";
import type { Project } from "@/lib/content";

export default function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<"all" | "web" | "sys">("all");
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured && (filter === "all" || p.category === filter));
  const card = (p: Project, feat: boolean) => (
    <article className="proj" key={p.title}>
      <div className="thumb">
        {p.image ? <img src={p.image} alt={p.title} loading="lazy" />
          : <span className="type">{p.title}</span>}
      </div>
      <div className="body">
        {feat && <span className="feat-tag">Featured Project</span>}
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
    </article>
  );
  return (
    <>
      <div className="proj-grid">{featured.map((p) => card(p, true))}</div>
      <h3 style={{ marginTop: 48, fontSize: "1.5rem" }} className="en">More Projects</h3>
      <p className="lead">أنظمة إدارة ومواقع تانية — فلتر حسب نوع الشغل اللي بتدور عليه.</p>
      <div className="filters">
        {([["all", "الكل"], ["web", "مواقع ومنصات"], ["sys", "أنظمة إدارة"]] as const).map(([v, label]) => (
          <button key={v} className={filter === v ? "on" : ""} onClick={() => setFilter(v)}>{label}</button>
        ))}
      </div>
      <div className="proj-grid">{rest.map((p) => card(p, false))}</div>
    </>
  );
}
