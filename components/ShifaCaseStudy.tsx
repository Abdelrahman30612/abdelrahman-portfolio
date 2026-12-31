import Image from "next/image";
import Link from "next/link";
import {
  buildShifaJsonLd,
  shifaCopy,
  SHIFA_GITHUB_URL,
  SHIFA_IMAGE,
  SHIFA_LIVE_URL,
  SHIFA_PATHS,
  type CaseStudyLang,
} from "@/lib/shifa-case-study";

export default function ShifaCaseStudy({ lang }: { lang: CaseStudyLang }) {
  const c = shifaCopy(lang);
  const home = lang === "en" ? "/en" : "/";
  const other = lang === "en" ? SHIFA_PATHS.ar : SHIFA_PATHS.en;
  const jsonLd = JSON.stringify(buildShifaJsonLd(lang)).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <a className="skip-link" href="#main">{lang === "en" ? "Skip to main content" : "تخطَّ إلى المحتوى الرئيسي"}</a>
      <header className="case-nav">
        <div className="wrap case-nav-in">
          <Link href={home} className="case-back">
            <span aria-hidden="true">{lang === "en" ? "←" : "→"}</span> {c.back}
          </Link>
          <Link
            href={other}
            hrefLang={lang === "en" ? "ar" : "en"}
            lang={lang === "en" ? "ar" : "en"}
            className="lang-toggle"
          >
            {c.otherLang}
          </Link>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="case-study">
        <div className="wrap">
          <p className="feat-tag">{c.eyebrow}</p>
          <h1>{c.h1}</h1>
          <p className="lead case-lead">{c.lead}</p>

          <div className="hero-ctas case-ctas">
            <a
              className="btn"
              href={SHIFA_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.live} ${lang === "en" ? "(opens in a new tab)" : "(يفتح في تبويب جديد)"}`}
            >
              {c.live} <span aria-hidden="true">↗</span>
            </a>
            <a
              className="btn ghost"
              href={SHIFA_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.github} ${lang === "en" ? "(opens in a new tab)" : "(يفتح في تبويب جديد)"}`}
            >
              {c.github} <span aria-hidden="true">↗</span>
            </a>
          </div>

          <figure className="case-shot">
            <Image
              src={SHIFA_IMAGE}
              alt={c.imageAlt}
              width={1280}
              height={800}
              sizes="(max-width: 820px) calc(100vw - 48px), 1032px"
              priority
            />
          </figure>

          <section aria-labelledby="case-facts" className="case-block">
            <h2 id="case-facts">{c.factsTitle}</h2>
            <dl className="case-facts">
              {c.facts.map(([term, value]) => (
                <div key={term} className="case-fact">
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {c.sections.map((section) => (
            <section key={section.title} className="case-block">
              <h2>{section.title}</h2>
              {"paragraphs" in section &&
                section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              {"bullets" in section && section.bullets && (
                <ul className="case-list">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="case-cta" aria-labelledby="case-cta-title">
            <h2 id="case-cta-title">{c.ctaTitle}</h2>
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
