import { getContent } from "@/lib/store";
import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const c = await getContent();
  const themeVars = {
    "--accent": c.theme.accent,
    "--accent-dark": c.theme.accentDark,
    "--accent-light": c.theme.accentLight,
  } as React.CSSProperties;

  return (
    <div style={themeVars}>
      <nav>
        <div className="nav-in">
          <a className="sig" href="#top">Abdelrahman</a>
          <div className="nav-links">
            <a href="#top">الرئيسية</a>
            <a href="#experience">خبرتي</a>
            <a href="#work">أعمالي</a>
            <a href="#contact">تواصل</a>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <p className="greet">{c.hero.greeting} <b>{c.hero.name}</b></p>
            <p className="role">{c.hero.roleLine}</p>
            <h1>{c.hero.headline} <span className="accent">{c.hero.headlineAccent}</span></h1>
            <p className="desc">{c.hero.description}</p>
            <div className="hero-ctas">
              <a className="btn" href="#contact">{c.hero.primaryCta}</a>
              <a className="btn ghost" href="#work">{c.hero.secondaryCta}</a>
            </div>
          </div>
          <div className="portrait">
            <img src={c.hero.portrait} alt={c.hero.name} />
          </div>
        </div>
      </header>

      {c.sections.about && (
        <section>
          <div className="wrap">
            <h2 className="title en">{c.about.titleEn} <span className="accent">{c.about.titleAccent}</span></h2>
            <p className="lead">{c.about.intro}</p>
            <p className="lead" style={{ marginTop: 12 }}>{c.about.body}</p>
            <div className="stats">
              {c.about.stats.map((s) => (
                <div className="stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
              ))}
            </div>
            <div className="chips">
              {c.about.certificates.map((cert) => <span key={cert} className="en">{cert}</span>)}
            </div>
          </div>
        </section>
      )}

      {c.sections.experience && (
        <section className="alt" id="experience">
          <div className="wrap">
            <h2 className="title en">Work Experience</h2>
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
        <section>
          <div className="wrap">
            <h2 className="title">{c.skillsIntro.title} <span className="accent">{c.skillsIntro.titleAccent}</span></h2>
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
        <section className="alt" id="work">
          <div className="wrap">
            <h2 className="title en">Featured Projects</h2>
            <p className="lead">أبرز شغلي البرمجي: منصات حجز وتعليم ومجتمع وبوابات تسجيل — وبعده باقي المشاريع والأنظمة.</p>
            <div style={{ marginTop: 34 }}>
              <Projects projects={c.projects} />
            </div>
          </div>
        </section>
      )}

      {c.sections.services && (
        <section id="services">
          <div className="wrap">
            <h2 className="title en">{c.servicesIntro.titleEn}</h2>
            <p className="lead">{c.servicesIntro.description}</p>
            <div className="cards">
              {c.services.map((s) => (
                <div className="card" key={s.title}>
                  <p className="en-sub">{s.titleEn}</p>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <div className="tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.sections.leadership && (
        <section className="alt">
          <div className="wrap">
            <h2 className="title en">Leadership</h2>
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

      {c.sections.contact && (
        <section id="contact">
          <div className="wrap">
            <h2 className="title en">{c.contact.titleEn}</h2>
            <p className="lead">{c.contact.description}</p>
            <div className="contact-grid">
              <div>
                <div className="info-row">
                  <small>EMAIL</small>
                  <a href={`mailto:${c.contact.email}`} className="en">{c.contact.email}</a>
                </div>
                <div className="info-row">
                  <small>PHONE</small>
                  <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`} className="en">{c.contact.phone}</a>
                  {" · "}
                  <a href={`https://wa.me/${c.contact.whatsapp}`} target="_blank" rel="noreferrer">whatsapp ↗</a>
                </div>
                <div className="info-row">
                  <small>LINKEDIN</small>
                  <a href={c.contact.linkedin} target="_blank" rel="noreferrer" className="en">{c.contact.linkedinLabel} ↗</a>
                </div>
                <div className="info-row">
                  <small>LOCATION</small>
                  <span className="en">{c.contact.location}</span>
                </div>
              </div>
              <ContactForm whatsapp={c.contact.whatsapp} />
            </div>
          </div>
        </section>
      )}

      <footer>
        <div className="wrap foot-in">
          <span className="sig">Abdelrahman</span>
          <div className="foot-links">
            <a href="#top">الرئيسية</a>
            <a href="#experience">خبرتي</a>
            <a href="#work">أعمالي</a>
            <a href="#services">خدماتي</a>
            <a href="#contact">تواصل</a>
          </div>
          <p style={{ width: "100%" }}>{c.footer}</p>
        </div>
      </footer>
    </div>
  );
}
