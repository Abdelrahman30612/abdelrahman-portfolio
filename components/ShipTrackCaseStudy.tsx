import Image from "next/image";
import Link from "next/link";
import {
  SHIPTRACK,
  shiptrackContent,
  shiptrackJsonLd,
  type CaseLang,
} from "@/lib/shiptrack-case-study";

// Server-rendered case study so the full Arabic/English text is in the
// HTML for search engines (no client-side language toggle).
export default function ShipTrackCaseStudy({ lang }: { lang: CaseLang }) {
  const c = shiptrackContent[lang];
  const home = lang === "en" ? "/en" : "/";
  const jsonLd = JSON.stringify(shiptrackJsonLd(lang)).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="skip-link" href="#main">{lang === "en" ? "Skip to main content" : "تخطَّ إلى المحتوى الرئيسي"}</a>
      <nav aria-label={lang === "en" ? "Main navigation" : "التنقل الرئيسي"}>
        <div className="nav-in">
          <Link className="sig" href={home}>Abdelrahman</Link>
          <div className="nav-links">
            <Link href={`${home}#work`}>{c.breadcrumb[1]}</Link>
            <Link href={SHIPTRACK.path[lang === "en" ? "ar" : "en"]} hrefLang={lang === "en" ? "ar" : "en"} lang={lang === "en" ? "ar" : "en"}>
              {c.otherLang}
            </Link>
          </div>
        </div>
      </nav>
      <main id="main" tabIndex={-1}>
        <section className="hero case-hero">
          <div className="wrap">
            <nav className="case-crumb" aria-label={lang === "en" ? "Breadcrumb" : "مسار التنقل"}>
              <Link href={home}>{c.breadcrumb[0]}</Link> /{" "}
              <Link href={`${home}#work`}>{c.breadcrumb[1]}</Link> /{" "}
              <span aria-current="page">{c.breadcrumb[2]}</span>
            </nav>
            <span className="feat-tag">{c.eyebrow}</span>
            <h1>{c.h1}</h1>
            <p className="lead">{c.lead}</p>
            <div className="hero-ctas">
              <a className="btn" href={SHIPTRACK.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${c.ctas.live.replace(" ↗", "")} ${lang === "en" ? "(opens in a new tab)" : "(يفتح في تبويب جديد)"}`}>{c.ctas.live}</a>
              <a className="btn ghost" href={SHIPTRACK.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${c.ctas.github.replace(" ↗", "")} ${lang === "en" ? "(opens in a new tab)" : "(يفتح في تبويب جديد)"}`}>{c.ctas.github}</a>
            </div>
            <figure className="case-shot">
              <Image
                src={SHIPTRACK.image}
                alt={c.ogAlt}
                width={1280}
                height={800}
                sizes="(max-width: 640px) calc(100vw - 36px), 1032px"
                priority
              />
            </figure>
            <dl className="case-facts">
              {c.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {c.sections.map((s, i) => (
          <section key={s.id} id={s.id} className={i % 2 ? "alt" : undefined} aria-labelledby={`${s.id}-title`}>
            <div className="wrap">
              <h2 className="title" id={`${s.id}-title`}>{s.h2}</h2>
              {s.paragraphs.map((p) => (
                <p className="lead case-p" key={p.slice(0, 32)}>{p}</p>
              ))}
              {"features" in s && s.features && (
                <div className="cards">
                  {s.features.map((f) => (
                    <article className="card" key={f.h3}>
                      <h3>{f.h3}</h3>
                      <p>{f.p}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}

        <section aria-labelledby="case-faq-title">
          <div className="wrap">
            <h2 className="title" id="case-faq-title">{c.faqTitle}</h2>
            <div className="faq-list">
              {c.faq.map((f, i) => (
                <details className="faq-item" key={f.q} open={i === 0}>
                  <summary><h3>{f.q}</h3></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <div className="hero-ctas case-cta">
              <Link className="btn" href={`${home}#contact`}>{c.ctas.contact}</Link>
              <Link className="btn ghost" href={home}>{c.backHome}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
