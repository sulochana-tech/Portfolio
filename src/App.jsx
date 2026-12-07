import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Menu,
  X,
  Code2,
  Layers3,
  Users,
  Lightbulb,
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";

const github = "https://github.com/sulochana-tech";
const linkedin = "https://www.linkedin.com/in/sulochana-pokhrel-72701b347";

const skills = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React"] },
  { group: "Programming", items: ["C", "C++", "Dart"] },
  { group: "App development", items: ["Flutter"] },
  {
    group: "Tools & workflow",
    items: ["Git", "GitHub", "VS Code", "Responsive design"],
  },
];

const projects = [
  {
    number: "01",
    name: "Sanket",
    type: "Community problem reporting platform",
    description:
      "A web application concept for reporting local issues such as damaged streetlights, potholes, waste and drainage problems. Contributed to the frontend as part of CodeFest 2025.",
    tags: ["Frontend development", "Civic technology"],
    liveUrl: null,
    sourceUrl: "https://github.com/sulochana-tech/TeamCodeOrbitX",
  },
  {
    number: "02",
    name: "Smart College Companion",
    type: "Student-focused application concept",
    description:
      "A student companion concept designed around making everyday college information and activities easier to access.",
    tags: ["Problem solving", "Application design"],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    number: "03",
    name: "Attendance Management System",
    type: "Team project",
    description:
      "Collaborative project exploring a digital approach to recording and managing attendance.",
    tags: ["Team collaboration", "Software development"],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    number: "04",
    name: "Darts Product & Invoice System",
    type: "Management system",
    description:
      "A system concept covering product, customer and invoice management workflows.",
    tags: ["Data management", "Application logic"],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    number: "05",
    name: "TradeFlow-app",
    type: "Trade and business management application",
    description:
      "A business application concept for managing trade operations, inventory movement and day-to-day workflow in a more organized way.",
    tags: ["Business workflows", "Application development"],
    liveUrl: null,
    sourceUrl: "https://github.com/sulochana-tech/TradeFlow-app",
  },
  {
    number: "06",
    name: "Restaurant Management System",
    type: "Hospitality management system",
    description:
      "A restaurant management solution for handling orders, menu items, billing and operational tasks in one streamlined system.",
    tags: ["Management system", "User experience"],
    liveUrl: null,
    sourceUrl: "https://github.com/sulochana-tech/Restaurant-Management-System",
  },
];

const journey = [
  {
    date: "2025 — 2026",
    role: "Vice Treasurer",
    org: "Code for Change, Rupandehi",
    detail:
      "Contributing to a student-led technology community through coordination, collaboration and community activities.",
  },
  {
    date: "2025",
    role: "Organizer & Participant",
    org: "CodeFest 2025 · Rupandehi",
    detail:
      "Worked with Team CodeOrbitX on Sanket, a civic issue-reporting web application.",
  },
  {
    date: "2027",
    role: "Volunteer",
    org: "WordCamp Nepal 2027",
    detail: "Selected to contribute to the WordPress community as a volunteer.",
  },
];

function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Journey", "#journey"],
    ["Contact", "#contact"],
  ];

  useEffect(() => {
    const revealTargets = document.querySelectorAll(
      ".hero-copy, .hero-art, .section-heading, .about-grid, .skills-grid, .project-card, .timeline-item, .contact-inner",
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealTargets.forEach((element) => element.classList.add("visible"));
      return;
    }

    revealTargets.forEach((element) => element.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );

    revealTargets.forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">S.</span>
          <span>
            Sulochana<span className="brand-dot">.</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a
            className="nav-cta"
            href={linkedin}
            target="_blank"
            rel="noreferrer"
          >
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" /> COMPUTER ENGINEERING STUDENT ·
              DEVELOPER
            </div>
            <h1>
              Building digital
              <br />
              experiences with <span className="gradient-text">purpose.</span>
            </h1>
            <p className="hero-intro">
              I'm <strong>Sulochana Pokhrel</strong> — a software developer and
              Computer Engineering student interested in creating thoughtful,
              useful and user-friendly applications.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#about">
                Get to know me <ArrowDown size={16} />
              </a>
            </div>
            <div className="social-row">
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} /> GitHub
              </a>
              <span className="social-divider" />
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Abstract decorative code illustration"
          >
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="code-card">
              <div className="code-top">
                <span />
                <span />
                <span />
                <small>developer.js</small>
              </div>
              <div className="code-lines">
                <p>
                  <i>01</i> <b>const</b> <em>developer</em> = {"{"}
                </p>
                <p>
                  <i>02</i> &nbsp;name: <strong>'Sulochana'</strong>,
                </p>
                <p>
                  <i>03</i> &nbsp;focus: <strong>'Building'</strong>,
                </p>
                <p>
                  <i>04</i> &nbsp;mindset: <strong>'Always learning'</strong>
                </p>
                <p>
                  <i>05</i> {"};"}
                </p>
                <p className="code-comment">
                  <i>06</i> // turning ideas into reality ✦
                </p>
              </div>
              <div className="code-footer">
                <span>
                  <span className="status-dot" /> Available to learn &
                  collaborate
                </span>
                <span>JS</span>
              </div>
            </div>
            <div className="floating-chip chip-top">
              <Code2 size={16} /> <span>Clean code</span>
            </div>
            <div className="floating-chip chip-bottom">
              <Layers3 size={16} /> <span>Creative thinking</span>
            </div>
            <div className="hero-spark spark-one">✳</div>
            <div className="hero-spark spark-two">✦</div>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
          </div>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading
            eyebrow="01 / ABOUT"
            title="A little about me."
            note="Curiosity drives what I build and how I grow."
          />
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">
                I'm a Computer Engineering student with a growing passion for{" "}
                <span className="accent-text">software development</span>,
                frontend experiences and solving real-world problems through
                technology.
              </p>
              <p className="body-copy">
                I enjoy exploring how ideas become practical products — from
                shaping an interface to understanding the logic behind it. Along
                the way, I've worked on student projects, participated in tech
                events and contributed to a technology community.
              </p>
              <p className="body-copy">
                I'm continuously learning, experimenting and looking for
                opportunities to collaborate with people who love building
                meaningful things.
              </p>
              <a
                className="inline-link"
                href={github}
                target="_blank"
                rel="noreferrer"
              >
                Explore my GitHub <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="about-side">
              <div className="info-card">
                <span className="info-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <small>BASED IN</small>
                  <strong>Nepal</strong>
                </div>
              </div>
              <div className="info-card">
                <span className="info-icon">
                  <Code2 size={18} />
                </span>
                <div>
                  <small>EDUCATION</small>
                  <strong>Computer Engineering</strong>
                  <span>Lumbini Engineering College</span>
                </div>
              </div>
              <div className="info-card">
                <span className="info-icon">
                  <Lightbulb size={18} />
                </span>
                <div>
                  <small>CURRENT FOCUS</small>
                  <strong>Frontend & Full-stack</strong>
                  <span>Learning by building</span>
                </div>
              </div>
              <div className="info-card">
                <span className="info-icon">
                  <Users size={18} />
                </span>
                <div>
                  <small>COMMUNITY</small>
                  <strong>Tech events & collaboration</strong>
                  <span>Code for Change · WordCamp</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHeading
            eyebrow="02 / TOOLKIT"
            title="Tools I work with."
            note="A growing toolkit, built through coursework, projects and practice."
          />
          <div className="skills-grid">
            {skills.map((s, index) => (
              <div className="skill-card" key={s.group}>
                <div className="skill-card-top">
                  <span>0{index + 1}</span>
                  <ArrowUpRight size={17} />
                </div>
                <h3>{s.group}</h3>
                <div className="skill-tags">
                  {s.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Things I've worked on."
            note="A selection of academic, collaborative and community-driven projects."
          />
          <div className="projects-list">
            {projects.map((p) => (
              <article className="project-card" key={p.number}>
                <div className="project-number">{p.number}</div>
                <div className="project-content">
                  <span className="project-type">{p.type}</span>
                  <h3>
                    {p.liveUrl ? (
                      <a
                        className="project-title-link"
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {p.name} <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      p.name
                    )}
                  </h3>
                  <p>{p.description}</p>
                  <div className="project-tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    {p.liveUrl ? (
                      <a
                        className="project-action project-action-primary"
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span
                        className="project-action project-action-disabled"
                        aria-disabled="true"
                      >
                        Live Demo pending
                      </span>
                    )}{" "}
                    {p.sourceUrl ? (
                      <a
                        className="project-action"
                        href={p.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={14} /> Source Code
                      </a>
                    ) : (
                      <span
                        className="project-action project-action-disabled"
                        aria-disabled="true"
                      >
                        <Github size={14} /> Source pending
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="project-footnote">
            Want to explore more?{" "}
            <a href={github} target="_blank" rel="noopener noreferrer">
              Visit my GitHub profile <ExternalLink size={13} />
            </a>
          </p>
        </section>

        <section className="section-wrap section-block" id="journey">
          <SectionHeading
            eyebrow="04 / EXPERIENCE & COMMUNITY"
            title="Growing beyond code."
            note="Learning through people, projects and shared experiences."
          />
          <div className="timeline">
            {journey.map((item, i) => (
              <div className="timeline-item" key={item.org}>
                <div className="timeline-marker">0{i + 1}</div>
                <div className="timeline-date">{item.date}</div>
                <div className="timeline-content">
                  <h3>{item.role}</h3>
                  <span>{item.org}</span>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <span className="eyebrow">05 / GET IN TOUCH</span>
            <h2>
              Have an idea?
              <br />
              <span className="gradient-text">Let's build something.</span>
            </h2>
            <p>
              I'm always interested in learning, connecting and collaborating on
              meaningful technology projects.
            </p>
            <div className="contact-actions">
              <a
                className="button button-primary"
                href={linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn <ArrowUpRight size={17} />
              </a>
              <a
                className="button button-secondary"
                href={github}
                target="_blank"
                rel="noreferrer"
              >
                Explore GitHub <Github size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">S.</span>
          <span>
            Sulochana<span className="brand-dot">.</span>
          </span>
        </a>
        <span>
          Designed & built with curiosity. © {new Date().getFullYear()}{" "}
          Sulochana Pokhrel.
        </span>
        <div className="footer-social">
          <a href={github} target="_blank" rel="noreferrer">
            <Github size={17} />
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={17} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
