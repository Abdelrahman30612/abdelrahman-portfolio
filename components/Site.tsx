// Server component: only Projects (filter) and ContactForm are client
// islands, so the page content is not shipped/hydrated as client JS.
import type { SiteContent } from "@/lib/content";
import { dict, Lang } from "@/lib/i18n";
import Image from "next/image";
import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";
import { seoContent } from "@/lib/seo-content";

export default function Site({ c, initialLang = "ar" }: { c: SiteContent; initialLang?: Lang }) {
  const lang = initialLang;
  const t = dict[lang];
  const en = lang === "en";
  const faq = seoContent[lang];
  const showTestimonials = c.sections.testimonials && c.testimonials.length > 0;

  const themeVars = {
    "--accent": c.theme.accent,
    "--accent-dark": c.theme.accentDark,
    "--accent-light": c.theme.accentLight,
  } as React.CSSProperties;

  return (
    <div style={themeVars} dir={en ? "ltr" : "rtl"} lang={lang}>
      <a className="skip-link" href="#main">{en ? "Skip to main content" : "تخطَّ إلى المحتوى الرئيسي"}</a>
      <nav aria-label={en ? "Main navigation" : "التنقل الرئيسي"}>
        <div className="nav-in">
          <a className="sig" href="#top" lang="en" aria-label={en ? "Abdelrahman — back to top" : "Abdelrahman — العودة للأعلى"}>Abdelrahman</a>
          <div className="nav-links">
            <a href="#top">{t.home}</a>
            {c.sections.experience && <a href="#experience">{t.experience}</a>}
            {c.sections.projects && <a href="#work">{t.work}</a>}
            {c.sections.contact && <a href="#contact">{t.contact}</a>}
            <a
              className="lang-toggle"
              href={en ? "/" : "/en"}
              hrefLang={en ? "ar" : "en"}
              aria-label={en ? "التبديل للعربية" : "Switch to English"}
            >
              <span lang={en ? "ar" : "en"}>{en ? "عربي" : "EN"}</span>
            </a>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <p className="greet">{en ? (c.hero.greetingEn || c.hero.greeting) : c.hero.greeting}{" "}
              <b>{en ? (c.hero.nameEn || c.hero.name) : c.hero.name}</b></p>
            <p className="role" lang="en">{c.hero.roleLine}</p>
            <h1><span className="sr-only">{en ? "Abdelrahman Mostafa — Full-Stack Developer in Egypt. " : "عبدالرحمن مصطفى — مطور Full-Stack في مصر. "}</span>{en ? (c.hero.headlineEn || c.hero.headline) : c.hero.headline}{" "}
              <span className="accent">{en ? (c.hero.headlineAccentEn || c.hero.headlineAccent) : c.hero.headlineAccent}</span></h1>
            <p className="desc">{en ? (c.hero.descriptionEn || c.hero.description) : c.hero.description}</p>
            <p className="desc" style={{ marginTop: 10, fontSize: ".95rem" }}>{en ? "Full-Stack Developer in Shebin El-Kom, Egypt — Laravel, React, Next.js and Node.js." : "مطور Full-Stack في شبين الكوم، مصر — Laravel وReact وNext.js وNode.js."}</p>
            <div className="hero-ctas">
              {c.sections.contact && <a className="btn" href="#contact">{en ? (c.hero.primaryCtaEn || c.hero.primaryCta) : c.hero.primaryCta}</a>}
              {c.sections.projects && <a className="btn ghost" href="#work">{en ? (c.hero.secondaryCtaEn || c.hero.secondaryCta) : c.hero.secondaryCta}</a>}
              {c.hero.cvUrl && (
                <a className="btn ghost" href={c.hero.cvUrl} download>
                  <span aria-hidden="true">⬇</span> {en ? (c.hero.cvLabelEn || c.hero.cvLabel) : c.hero.cvLabel}
                </a>
              )}
            </div>
            {c.about.stats.length > 0 && (
              <div className="hero-stats">
                {c.about.stats.map((s) => (
                  <div className="hero-stat" key={s.label}>
                    <b>{s.value}</b>
                    <span>{en ? (s.labelEn || s.label) : s.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="portrait">
            <Image src={c.hero.portrait} alt={en ? "Abdelrahman Mostafa, Full-Stack Developer in Egypt" : "عبدالرحمن مصطفى، مطور Full-Stack في مصر"} width={1344} height={1792} sizes="(max-width: 640px) calc(100vw - 36px), 420px" priority fetchPriority="high" />
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>

      {c.sections.about && (
        <section id="about" aria-labelledby="about-title">
          <div className="wrap">
            <h2 className="title en" id="about-title" lang="en">{c.about.titleEn} <span className="accent">{c.about.titleAccent}</span></h2>
            <p className="lead">{en ? (c.about.introEn || c.about.intro) : c.about.intro}</p>
            <p className="lead" style={{ marginTop: 12 }}>{en ? (c.about.bodyEn || c.about.body) : c.about.body}</p>
            <div className="stats">
              {c.about.stats.map((s) => (
                <div className="stat" key={s.label}><b>{s.value}</b><span>{en ? (s.labelEn || s.label) : s.label}</span></div>
              ))}
            </div>
            <div className="chips">
              {c.about.certificates.map((cert) => <span key={cert} className="en">{cert}</span>)}
            </div>
          </div>
        </section>
      )}

      {c.sections.experience && (
        <section className="alt" id="experience" aria-labelledby="experience-title">
          <div className="wrap">
            <h2 className="title en" id="experience-title" lang="en">{t.workExperience}</h2>
            <div className="cards">
              {c.experience.map((e) => (
                <div className="card" key={e.title}>
                  <p className="period">{e.period}</p>
                  <h3>{e.title}</h3>
                  <p>{e.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.sections.skills && (
        <section id="skills" aria-labelledby="skills-title">
          <div className="wrap">
            <h2 className="title" id="skills-title">{c.skillsIntro.title} <span className="accent">{c.skillsIntro.titleAccent}</span></h2>
            <p className="lead">{c.skillsIntro.description}</p>
            <div className="badges">
              {c.skillsIntro.badges.map((b) => <span key={b}>{b}</span>)}
            </div>
            <div className="cards">
              {c.skillGroups.map((g) => (
                <div className="card" key={g.title}>
                  <p className="en-sub">{g.folder}</p>
                  <h3>{g.title}</h3>
                  <p>{g.description}</p>
                  <div className="tags">{g.skills.map((s) => <span key={s}>{s}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.sections.projects && (
        <section className="alt" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <h2 className="title en" id="work-title" lang="en">{t.featuredProjects}</h2>
            <p className="lead">{t.featuredLead}</p>
            <div style={{ marginTop: 34 }}>
              <Projects projects={c.projects} lang={lang} />
            </div>
          </div>
        </section>
      )}

      {c.sections.services && (
        <section id="services" aria-labelledby="services-title">
          <div className="wrap">
            <h2 className="title en" id="services-title" lang="en">{c.servicesIntro.titleEn}</h2>
            <p className="lead">{c.servicesIntro.description}</p>
            <div className="cards">
              {c.services.map((s) => (
                <div className="card" key={s.title}>
                  <p className="en-sub">{s.titleEn}</p>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <div className="tags">{s.tags.map((x) => <span key={x}>{x}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.sections.leadership && (
        <section className="alt" id="leadership" aria-labelledby="leadership-title">
          <div className="wrap">
            <h2 className="title en" id="leadership-title" lang="en">{t.leadership}</h2>
            <div className="cards">
              {c.leadership.map((l) => (
                <div className="card" key={l.title}>
                  <p className="en-sub">{l.role}</p>
                  <h3>{l.title}</h3>
                  <p>{l.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {showTestimonials && (
        <section id="testimonials" aria-labelledby="testimonials-title">
          <div className="wrap">
            <h2 className="title" id="testimonials-title">{t.testimonials}</h2>
            <div className="cards">
              {c.testimonials.map((tm, i) => (
                <figure className="card testi" key={`${tm.name}-${i}`}>
                  <blockquote>“{tm.text}”</blockquote>
                  <figcaption>
                    <b>{tm.name}</b>
                    {tm.role && <span>{tm.role}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Visible FAQ (same Q&A as the FAQPage JSON-LD in HomePage).
          <details>/<summary> keeps every answer in the DOM for crawlers
          and works without JS. */}
      <section id="faq" aria-labelledby="faq-title" className={showTestimonials ? "alt" : ""}>
        <div className="wrap">
          <h2 className="title" id="faq-title">{faq.faqHeading}</h2>
          <p className="lead">{faq.faqIntro}</p>
          <div className="faq-list">
            {faq.faqs.map((f, i) => (
              <details className="faq-item" key={f.question} open={i === 0}>
                <summary><h3>{f.question}</h3></summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {c.sections.contact && (
        <section id="contact" aria-labelledby="contact-title" className={showTestimonials ? "" : "alt"}>
          <div className="wrap">
            <h2 className="title en" id="contact-title" lang="en">{c.contact.titleEn}</h2>
            <p className="lead">{c.contact.description}</p>
            <div className="contact-grid">
              <div>
                <div className="info-row">
                  <small lang="en">EMAIL</small>
                  <a href={`mailto:${c.contact.email}`} className="en">{c.contact.email}</a>
                </div>
                <div className="info-row">
                  <small lang="en">PHONE</small>
                  <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`} className="en">{c.contact.phone}</a>
                  {" · "}
                  <a href={`https://wa.me/${c.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={en ? "WhatsApp (opens in a new tab)" : "واتساب (يفتح في تبويب جديد)"}><span lang="en">WhatsApp</span> <span aria-hidden="true">↗</span></a>
                </div>
                <div className="info-row">
                  <small lang="en">LINKEDIN</small>
                  <a href={c.contact.linkedin} target="_blank" rel="me noopener noreferrer" className="en" aria-label={`${c.contact.linkedinLabel} — LinkedIn ${en ? "(opens in a new tab)" : "(يفتح في تبويب جديد)"}`}>{c.contact.linkedinLabel} <span aria-hidden="true">↗</span></a>
                </div>
                <div className="info-row">
                  <small lang="en">LOCATION</small>
                  <span className="en">{c.contact.location}</span>
                </div>
              </div>
              <ContactForm whatsapp={c.contact.whatsapp} lang={lang} />
            </div>
          </div>
        </section>
      )}

      </main>

      <footer>
        <div className="wrap foot-in">
          <span className="sig" lang="en">Abdelrahman</span>
          <div className="foot-links">
            <a href="#top">{t.home}</a>
            {c.sections.about && <a href="#about">{en ? "About" : "نبذة"}</a>}
            {c.sections.experience && <a href="#experience">{t.experience}</a>}
            {c.sections.skills && <a href="#skills">{en ? "Skills" : "مهاراتي"}</a>}
            {c.sections.projects && <a href="#work">{t.work}</a>}
            {c.sections.services && <a href="#services">{t.services}</a>}
            <a href="#faq">{t.faq}</a>
            {c.sections.contact && <a href="#contact">{t.contact}</a>}
          </div>
          <p style={{ width: "100%" }}>{c.footer}</p>
        </div>
      </footer>
    </div>
  );
}
