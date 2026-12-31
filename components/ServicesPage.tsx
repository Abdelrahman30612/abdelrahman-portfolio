import Image from "next/image";
import Link from "next/link";
import {
  buildServicesJsonLd,
  servicesCopy,
  SERVICES_PATHS,
  type ServicesLang,
} from "@/lib/services-page";

// Creative card layout for /services + /en/services: bento-style service
// cards with real project screenshots, numbered process cards, and
// principle cards — same black + muted-emerald identity as the homepage.
const SHOTS: Record<string, string> = {
  "websites-platforms": "/images/yourtrip.jpg",
  "management-systems": "/images/shiptrack.jpg",
  ecommerce: "/images/volt-store.jpg",
  "booking-systems": "/images/shifa-clinic.jpg",
};

const ICONS: Record<string, string> = {
  "websites-platforms": "M4 5h16v11H4z M2 20h20 M9 20l1-4 M15 20l-1-4",
  "management-systems": "M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z",
  ecommerce: "M4 5h2l2.4 11h10.2L21 8H7 M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2 M17 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2",
  "booking-systems": "M5 5h14v15H5z M5 10h14 M8 3v4 M16 3v4 M9 15l2 2 4-4",
  "apis-databases": "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  automation: "M13 2 4 14h6l-1 8 9-12h-6z",
};

function Icon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[id] ?? ICONS.automation} />
    </svg>
  );
}

export default function ServicesPage({ lang }: { lang: ServicesLang }) {
  const c = servicesCopy(lang);
  const home = lang === "en" ? "/en" : "/";
  const other = lang === "en" ? SERVICES_PATHS.ar : SERVICES_PATHS.en;
  const backArrow = lang === "en" ? "←" : "→";
  const fwdArrow = lang === "en" ? "→" : "←";
  const jsonLd = JSON.stringify(buildServicesJsonLd(lang)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="skip-link" href="#main">{lang === "en" ? "Skip to main content" : "تخطَّ إلى المحتوى الرئيسي"}</a>
      <header className="case-nav">
        <div className="wrap case-nav-in">
          <Link href={home} className="case-back">{backArrow} {c.back}</Link>
          <Link href={other} hrefLang={lang === "en" ? "ar" : "en"} lang={lang === "en" ? "ar" : "en"} className="lang-toggle">{c.otherLang}</Link>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="svc">
        <div className="wrap">
          <div className="svc-hero">
            <p className="feat-tag">{c.eyebrow} ✦</p>
            <h1>{c.h1}</h1>
            <p className="lead case-lead">{c.lead}</p>
            <div className="hero-ctas case-ctas">
              <Link className="btn" href={`${home}#contact`}>{c.cta}</Link>
              <Link className="btn ghost" href={`${home}#work`}>{c.workCta}</Link>
            </div>
          </div>

          <div className="svc-grid">
            {c.services.map((s, i) => (
              <article key={s.id} id={s.id} className={`svc-card${i === 0 ? " svc-wide" : ""}`} aria-labelledby={`${s.id}-title`}>
                <div className="svc-media">
                  {SHOTS[s.id] ? (
                    <Image src={SHOTS[s.id]} alt="" width={960} height={540} sizes="(max-width:820px) 100vw, 50vw" />
                  ) : (
                    <div className="svc-pattern" aria-hidden="true"><Icon id={s.id} /></div>
                  )}
                  <span className="svc-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="svc-icon"><Icon id={s.id} /></span>
                </div>
                <div className="svc-body">
                  <h2 id={`${s.id}-title`}>{s.title}</h2>
                  <p className="svc-desc">{s.description}</p>
                  <ul className="svc-includes" aria-label={c.includesLabel}>
                    {s.includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="tags">
                    {s.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  {s.examples && s.examples.length > 0 && (
                    <p className="svc-examples">{s.examples.join(" · ")}</p>
                  )}
                  {s.proof.map((p) => (
                    <Link key={p.href} href={p.href} className="svc-proof">
                      {c.proofLabel}: {p.label} <span aria-hidden="true">{fwdArrow}</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <section className="svc-section" aria-labelledby="services-process">
            <h2 id="services-process">{c.processTitle}</h2>
            <p className="lead">{c.processIntro}</p>
            <ol className="svc-steps">
              {c.process.map((step, i) => (
                <li key={step.title} className="svc-step">
                  <span className="svc-step-num" aria-hidden="true">{i + 1}</span>
                  <h3>{step.title.replace(/^[٠-٩0-9]+\s*—\s*/, "")}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="svc-section" aria-labelledby="services-principles">
            <h2 id="services-principles">{c.principlesTitle}</h2>
            <ul className="svc-principles">
              {c.principles.map((p) => (
                <li key={p}><span aria-hidden="true">✓</span>{p}</li>
              ))}
            </ul>
          </section>

          <section id="faq" className="svc-section" aria-labelledby="services-faq">
            <h2 id="services-faq">{c.faqTitle}</h2>
            <div className="faq-list">
              {c.faqs.map((f, i) => (
                <details key={f.question} className="faq-item" open={i === 0}>
                  <summary><h3>{f.question}</h3></summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="case-cta svc-cta" aria-labelledby="services-cta-title">
            <h2 id="services-cta-title">{c.ctaTitle}</h2>
            <p>{c.ctaText}</p>
            <Link className="btn" href={`${home}#contact`}>{c.cta}</Link>
          </section>
        </div>
      </main>
    </>
  );
}
