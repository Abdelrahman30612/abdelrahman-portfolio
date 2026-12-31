import Image from "next/image";
import Link from "next/link";
import {
  VOLT_STORE,
  buildVoltStoreJsonLd,
  voltStoreContent,
  voltStorePath,
  type CaseStudyLang,
} from "@/lib/case-studies/volt-store";

// Server-rendered case study page (SEO: full text in HTML, one H1,
// breadcrumb + FAQ visible to match the JSON-LD). Reuses the site's
// existing classes (.wrap/.btn/.card/.tags/.faq-*) so no globals.css
// change is needed; layout-only inline styles keep it self-contained.
export default function VoltStoreCaseStudy({ lang }: { lang: CaseStudyLang }) {
  const c = voltStoreContent[lang];
  const home = lang === "en" ? "/en" : "/";
  const otherLang: CaseStudyLang = lang === "en" ? "ar" : "en";
  const jsonLd = JSON.stringify(buildVoltStoreJsonLd(lang)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="skip-link" href="#main">{lang === "en" ? "Skip to main content" : "تخطَّ إلى المحتوى الرئيسي"}</a>
      <main id="main" tabIndex={-1}>
        <section className="hero" style={{ paddingBottom: 40 }}>
          <div className="wrap">
            <nav aria-label={lang === "en" ? "Breadcrumb" : "مسار التنقل"} className="crumb-nav" style={{ marginBottom: 8 }}>
              <ol
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  color: "var(--mut)",
                  fontSize: ".95rem",
                }}
              >
                <li>
                  <Link href={home}>{c.breadcrumbHome}</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`${home}#work`}>{c.breadcrumbWork}</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Volt Store</li>
                <li style={{ marginInlineStart: "auto" }}>
                  <Link href={voltStorePath(otherLang)} hrefLang={otherLang} lang={otherLang}>
                    {otherLang === "en" ? "English" : "العربية"}
                  </Link>
                </li>
              </ol>
            </nav>
            <p className="feat-tag">{c.eyebrow}</p>
            <h1 style={{ fontSize: "clamp(1.9rem,4.5vw,3rem)", fontWeight: 900, lineHeight: 1.4 }}>
              {c.h1}
            </h1>
            <p className="lead" style={{ marginTop: 16 }}>
              {c.intro}
            </p>
            <div className="hero-ctas" style={{ marginTop: 26 }}>
              <a className="btn" href={VOLT_STORE.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${c.liveCta.replace(" ↗", "")} ${lang === "en" ? "(opens in a new tab)" : "(يفتح في تبويب جديد)"}`}>
                {c.liveCta}
              </a>
              <a
                className="btn ghost"
                href={VOLT_STORE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.githubCta.replace(" ↗", "")} ${lang === "en" ? "(opens in a new tab)" : "(يفتح في تبويب جديد)"}`}
              >
                {c.githubCta}
              </a>
            </div>
            <div
              className="proj"
              style={{ marginTop: 36, maxWidth: 860 }}
            >
              <Image
                src={VOLT_STORE.image}
                alt={c.imageAlt}
                width={VOLT_STORE.imageWidth}
                height={VOLT_STORE.imageHeight}
                sizes="(max-width: 640px) calc(100vw - 48px), 860px"
                priority
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
                gap: 16,
                marginTop: 28,
                maxWidth: 860,
              }}
            >
              {c.facts.map((f) => (
                <div className="card" key={f.label} style={{ padding: 18 }}>
                  <small style={{ color: "var(--accent-light)", fontWeight: 800 }}>{f.label}</small>
                  <p style={{ marginTop: 6 }}>{f.value}</p>
                </div>
              ))}
            </div>
            <div className="tags" aria-label="Stack">
              {VOLT_STORE.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </section>

        {c.sections.map((s, i) => (
          <section key={s.heading} className={i % 2 ? "alt" : undefined} style={{ padding: "48px 0" }}>
            <div className="wrap">
              <h2 style={{ fontSize: "1.6rem", fontWeight: 900, marginBottom: 14 }}>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="lead" style={{ marginBottom: 12 }}>
                  {p}
                </p>
              ))}
              {s.bullets ? (
                <ul style={{ maxWidth: 720, paddingInlineStart: 22, color: "var(--mut)" }}>
                  {s.bullets.map((b) => (
                    <li key={b.slice(0, 40)} style={{ marginBottom: 8 }}>
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ))}

        <section style={{ padding: "48px 0" }} aria-labelledby="volt-faq-title">
          <div className="wrap">
            <h2 id="volt-faq-title" style={{ fontSize: "1.6rem", fontWeight: 900 }}>
              {c.faqHeading}
            </h2>
            <div className="faq-list">
              {c.faqs.map((f, i) => (
                <details className="faq-item" key={f.q} open={i === 0}>
                  <summary>
                    <h3>{f.q}</h3>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <div className="hero-ctas" style={{ marginTop: 34 }}>
              <Link className="btn" href={`${home}#contact`}>
                {c.contactCta}
              </Link>
              <Link className="btn ghost" href={`${home}#work`}>
                {c.backCta}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
