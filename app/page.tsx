import Image from "next/image";
import Experience from "@/components/Experience";
import ContactForm from "@/components/ContactForm";
import TechChip from "@/components/TechChip";
import { Nav, Reveal, TiltCard } from "@/components/ui";
import {
  education,
  experiences,
  interests,
  languages,
  personalProjects,
  proProjects,
  profile,
  skills,
  stats,
} from "@/lib/data";

function SectionHead({ idx, kicker, title }: { idx: string; kicker: string; title: string }) {
  return (
    <Reveal className="section-head">
      <p className="kicker">
        <span className="kicker__idx">{idx}</span>
        <span className="kicker__line" />
        {kicker}
      </p>
      <h2 className="h2">{title}</h2>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <Experience />
      <div className="hud-frame" aria-hidden="true" />
      <Nav />

      <main className="relative z-10">
        {/* ================= HERO ================= */}
        <section id="hero" className="hero">
          <div className="container">
            <div className="hero__content">
              <Reveal>
                <p className="badge" data-mood="happy">
                  <span className="pulse" /> Disponible pour de nouveaux projets
                </p>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="h1">
                  <span className="h1__small">
                    {profile.lastName} {profile.firstName}
                  </span>
                  <span className="h1__main">
                    <span className="glitch" data-text={profile.nickname.toUpperCase()}>
                      {profile.nickname.toUpperCase()}
                    </span>
                    <span className="h1__small">LUC</span>
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="hero__role">
                  <span className="mono text-(--accent)">&gt;_</span> {profile.role}
                  <span className="caret" />
                </p>
              </Reveal>
              <Reveal delay={300}>
                <p className="lead">
                  Je conçois des plateformes web de bout en bout — du backend aux interfaces utilisateurs —
                  et j&apos;explore l&apos;intelligence artificielle pour rendre les outils métier plus malins.
                </p>
              </Reveal>
              <Reveal delay={400} className="flex flex-wrap gap-3">
                <a href="#projects" className="btn btn--primary" data-mood="happy">
                  Voir mes projets <span aria-hidden="true">→</span>
                </a>
                <a href="#contact" className="btn btn--ghost" data-mood="curious">
                  Me contacter
                </a>
              </Reveal>
              <Reveal delay={500}>
                <dl className="hero__meta mono">
                  <div>
                    <dt>LOC</dt>
                    <dd>{profile.location}</dd>
                  </div>
                  <div>
                    <dt>STATUS</dt>
                    <dd>Master IA · en cours</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>
          <a href="#about" className="scroll-cue mono" data-mood="curious">
            <span>scroll</span>
            <span className="scroll-cue__bar" />
          </a>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about" className="section">
          <div className="container">
            <SectionHead idx="01" kicker="Profil" title="L'humain derrière le code" />
            <div className="grid items-center gap-10 md:grid-cols-[minmax(0,340px)_1fr]">
              <Reveal>
                <TiltCard className="portrait" mood="happy">
                  <div className="portrait__scan" />
                  <Image
                    src="/profile.png"
                    alt={`Portrait de ${profile.fullName}`}
                    width={418}
                    height={597}
                    priority
                    className="portrait__img"
                  />
                  <div className="portrait__tag mono">
                    ID · DIARY <span className="text-(--accent)">● online</span>
                  </div>
                </TiltCard>
              </Reveal>
              <Reveal delay={150} className="panel">
                <p className="text-lg leading-relaxed text-(--text)">{profile.pitch}</p>
                <p className="mt-4 leading-relaxed text-(--muted)">
                  Après une licence en informatique à l&apos;IT University, je poursuis un Master en Intelligence
                  Artificielle (eBIHAR) en partenariat avec l&apos;ESTIA, tout en livrant des projets concrets en
                  entreprise. 
                </p>
                <div className="stats">
                  {stats.map((s) => (
                    <div key={s.label} className="stat" data-mood="happy">
                      <span className="stat__value">{s.value}</span>
                      <span className="stat__label">{s.label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= SKILLS ================= */}
        <section id="skills" className="section">
          <div className="container">
            <SectionHead idx="02" kicker="Stack technique" title="Modules installés" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s, i) => (
                <Reveal key={s.group} delay={i * 80}>
                  <TiltCard className="card h-full">
                    <div className="card__top mono">
                      <span>{s.code}</span>
                      <span className="text-(--accent)">ACTIVE</span>
                    </div>
                    <h3 className="h3">{s.group}</h3>
                    <ul className="chips">
                      {s.items.map((it) => (
                        <TechChip key={it} label={it} />
                      ))}
                    </ul>
                  </TiltCard>
                </Reveal>
              ))}
              <Reveal delay={skills.length * 80}>
                <div className="card card--terminal h-full mono" data-mood="focus">
                  <p className="text-(--muted)">$ nova --scan skills</p>
                  <p>
                    <span className="text-(--ok)">✔</span> full-stack ......... OK
                  </p>
                  <p>
                    <span className="text-(--ok)">✔</span> data &amp; IA ........ OK
                  </p>
                  <p>
                    <span className="text-(--ok)">✔</span> esprit d&apos;équipe .. OK
                  </p>
                  <p className="text-(--accent)">
                    → candidat compatible<span className="caret" />
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE ================= */}
        <section id="experience" className="section">
          <div className="container">
            <SectionHead idx="03" kicker="Parcours" title="Expériences professionnelles" />
            <ol className="timeline">
              {experiences.map((x, i) => (
                <li key={x.company} className="timeline__item">
                  <span className="timeline__node" />
                  <Reveal delay={i * 100}>
                    <TiltCard className="card" mood="curious">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="h3">{x.company}</h3>
                        <span className="mono text-xs text-(--accent)">{x.period}</span>
                      </div>
                      <p className="mt-1 text-(--muted)">{x.role}</p>
                      <ul className="bullets">
                        {x.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                      {x.link && (
                        <a href={x.link} target="_blank" rel="noopener noreferrer" className="link mono" data-mood="happy">
                          hivangaimmo.com ↗
                        </a>
                      )}
                    </TiltCard>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section id="education" className="section">
          <div className="container">
            <SectionHead idx="04" kicker="Études" title="Formation & diplômes" />
            <div className="grid gap-5 md:grid-cols-2">
              {education.map((e, i) => (
                <Reveal key={e.title} delay={i * 90}>
                  <TiltCard className="card edu h-full" mood="curious">
                    <span className="edu__lvl mono">LVL {String(education.length - i).padStart(2, "0")}</span>
                    <p className="mono text-xs text-(--accent)">{e.period}</p>
                    <h3 className="h3 mt-2">{e.title}</h3>
                    <p className="mt-1 text-(--muted)">{e.school}</p>
                    {i === 0 && <span className="edu__live mono">● en cours</span>}
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PRO PROJECTS ================= */}
        <section id="pro" className="section">
          <div className="container">
            <SectionHead idx="05" kicker="Réalisations pro" title="Projets professionnels" />
            <Reveal>
              <a
                href={proProjects[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="feature"
                data-mood="happy"
              >
                <div className="feature__visual" aria-hidden="true">
                  <div className="browser">
                    <div className="browser__bar">
                      <span />
                      <span />
                      <span />
                      <p className="mono">hivangaimmo.com</p>
                    </div>
                    <div className="browser__body">
                      <div className="sk sk--hero browser__hero">
                        <Image
                          src="/hivangaimmo-logo.jpg"
                          alt=""
                          width={96}
                          height={96}
                          className="browser__logo"
                        />
                      </div>
                      <div className="sk-row">
                        <div className="sk sk--card" />
                        <div className="sk sk--card" />
                        <div className="sk sk--card" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="feature__body">
                  <p className="mono text-xs text-(--accent)">PROJET PHARE · {proProjects[0].year}</p>
                  <div className="mt-2 flex items-center gap-4">
                    <Image
                      src="/hivangaimmo-logo.jpg"
                      alt="Logo Hivangaimmo"
                      width={96}
                      height={96}
                      className="feature__logo"
                    />
                    <h3 className="h2 mt-0!">{proProjects[0].name}</h3>
                  </div>
                  <p className="mt-1 text-(--text)">{proProjects[0].tagline}</p>
                  <p className="mt-4 leading-relaxed text-(--muted)">{proProjects[0].description}</p>
                  <ul className="chips mt-5">
                    {proProjects[0].stack.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="btn btn--primary mt-6 inline-flex">
                    Visiter le site <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
            </Reveal>
            <Reveal delay={120}>
              <TiltCard className="card mt-5" mood="curious">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="h3">{proProjects[1].name}</h3>
                  <span className="mono text-xs text-(--accent)">{proProjects[1].year}</span>
                </div>
                <p className="mt-1 text-(--text)">{proProjects[1].tagline}</p>
                <p className="mt-2 text-(--muted)">{proProjects[1].description}</p>
                <ul className="chips mt-4">
                  {proProjects[1].stack.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          </div>
        </section>

        {/* ================= PERSONAL PROJECTS ================= */}
        <section id="projects" className="section">
          <div className="container">
            <SectionHead idx="06" kicker="Labo perso" title="Projets personnels" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {personalProjects.map((p, i) => (
                <Reveal key={p.name} delay={(i % 3) * 90}>
                  <TiltCard className="card project h-full" mood="happy">
                    <div className="card__top mono">
                      <span>PRJ.{String(i + 1).padStart(2, "0")}</span>
                      <span className={`status status--${p.status === "Terminé" ? "done" : "wip"}`}>{p.status}</span>
                    </div>
                    <h3 className="h3">{p.name}</h3>
                    <p className="mt-2 flex-1 text-(--muted)">{p.description}</p>
                    <ul className="chips mt-4">
                      {p.stack.map((t) => (
                        <TechChip key={t} label={t} />
                      ))}
                    </ul>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link mono mt-4"
                      data-mood="curious"
                    >
                      voir sur GitHub ↗
                    </a>
                  </TiltCard>
                </Reveal>
              ))}
              <Reveal delay={(personalProjects.length % 3) * 90}>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card--more h-full mono"
                  data-mood="happy"
                >
                  <span className="card--more__plus" aria-hidden="true">+</span>
                  <span className="text-(--text)">Tous mes dépôts</span>
                  <span className="text-xs text-(--accent)">github.com/DIARY7 ↗</span>
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= EXTRAS ================= */}
        <section id="extras" className="section">
          <div className="container">
            <SectionHead idx="07" kicker="Et aussi" title="Langues & centres d'intérêt" />
            <div className="grid gap-5 md:grid-cols-2">
              <Reveal>
                <div className="card h-full" data-mood="curious">
                  <h3 className="h3">Langues</h3>
                  <ul className="mt-4 space-y-4">
                    {languages.map((l) => (
                      <li key={l.name}>
                        <div className="flex justify-between text-sm">
                          <span>{l.name}</span>
                          <span className="mono text-(--muted)">{l.level}</span>
                        </div>
                        <div className="meter">
                          <span style={{ width: `${l.value}%` }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="card h-full">
                  <h3 className="h3">Centres d&apos;intérêt</h3>
                  <ul className="mt-4 grid grid-cols-3 gap-3">
                    {interests.map((it) => (
                      <li key={it.name} className="interest" data-mood="happy">
                        <span className="interest__icon">{it.icon}</span>
                        <span className="text-sm">{it.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="section">
          <div className="container">
            <SectionHead idx="08" kicker="Contact" title="Lançons une transmission" />
            <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
              <Reveal className="panel">
                <p className="leading-relaxed text-(--muted)">
                  Un projet, une mission, un stage ou simplement une question ? Écris-moi, je réponds rapidement.
                </p>
                <ul className="contact-list">
                  <li>
                    <span className="mono">EMAIL</span>
                    <a href={`mailto:${profile.email}`} data-mood="happy">
                      {profile.email}
                    </a>
                  </li>
                  <li>
                    <span className="mono">TÉL</span>
                    <a href={`tel:${profile.phone.replace(/\s/g, "")}`} data-mood="happy">
                      {profile.phone}
                    </a>
                  </li>
                  <li>
                    <span className="mono">GITHUB</span>
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" data-mood="happy">
                      github.com/DIARY7
                    </a>
                  </li>
                  <li>
                    <span className="mono">LOC</span>
                    <span>{profile.location}</span>
                  </li>
                </ul>
              </Reveal>
              <Reveal delay={120} className="panel">
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer mono">
        <span>
          © {profile.nickname} — {profile.fullName}
        </span>
        <span>Next.js · React Three Fiber · NOVA v1.0</span>
      </footer>
    </>
  );
}
