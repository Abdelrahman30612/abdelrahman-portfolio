import Link from "next/link";
import {
  buildServicesJsonLd,
  servicesCopy,
  SERVICES_PATHS,
  type ServicesLang,
} from "@/lib/services-page";

// Standalone services page (/services, /en/services). Reuses the
// case-study page styles (case-nav / case-study / case-block / case-cta)
// and FAQ styles already in globals.css, so no new CSS is needed.
export default function ServicesPage({ lang }: { lang: ServicesLang }) {
  const c = servicesCopy(lang);
  const home = lang === "en" ? "/en" : "/";
  const other = lang === "en" ? SERVICES_PATHS.ar : SERVICES_PATHS.en;
  const jsonLd = JSON.stringify(buildServicesJsonLd(lang)).replace(
    /</g,
    "\\u003c",
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <header className="case-nav">
        <div className="wrap case-nav-in">
          <Link href={home} className="case-back">
            ← {c.back}
          </Link>
          <Link
            href={other}
            hrefLang={lang === "en" ? "ar" : "en"}
            className="lang-toggle"
          >
            {c.otherLang}
          </Link>
        </div>
      </header>

      <main id="main" className="case-study">
        <div className="wrap">
          <p className="feat-tag">{c.eyebrow}</p>
          <h1>{c.h1}</h1>
          <p className="lead case-lead">{c.lead}</p>

          <div className="hero-ctas case-ctas">
            <Link className="btn" href={`${home}#contact`}>
              {c.cta}
            </Link>
            <Link className="btn ghost" href={`${home}#work`}>
              {c.workCta}
            </Link>
          </div>

          {c.services.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="case-block"
              aria-labelledby={`${s.id}-title`}
            >
              <h2 id={`${s.id}-title`}>{s.title}</h2>
              <p>{s.description}</p>
              <p>
                <strong>{c.includesLabel}:</strong>
              </p>
              <ul className="case-list">
                {s.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {s.examples && s.examples.length > 0 && (
                <p>{s.examples.join(" · ")}</p>
              )}
              {s.proof.map((p) => (
                <p key={p.href}>
                  <Link href={p.href} className="case-back">
                    {c.proofLabel}: {p.label} ←
                  </Link>
                </p>
              ))}
            </section>
          ))}

          <section className="case-block" aria-labelledby="services-process">
            <h2 id="services-process">{c.processTitle}</h2>
            <p>{c.processIntro}</p>
            {c.process.map((step) => (
              <div key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </section>

          <section className="case-block" aria-labelledby="services-principles">
            <h2 id="services-principles">{c.principlesTitle}</h2>
            <ul className="case-list">
              {c.principles.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>

          <section
            id="faq"
            className="case-block"
            aria-labelledby="services-faq"
          >
            <h2 id="services-faq">{c.faqTitle}</h2>
            <div className="faq-list">
              {c.faqs.map((f, i) => (
                <details key={f.question} className="faq-item" open={i === 0}>
                  <summary>
                    <h3>{f.question}</h3>
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="case-cta" aria-labelledby="services-cta-title">
            <h2 id="services-cta-title">{c.ctaTitle}</h2>
            <p>{c.ctaText}</p>
            <Link className="btn" href={`${home}#contact`}>
              {c.cta}
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
