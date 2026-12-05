import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Code2,
  Database,
  GitBranch,
  Layers3,
  X,
} from "lucide-react";
import { projects } from "./data/projects";
import { credentials } from "./data/credentials";
import "./styles.css";

const navItems = [
  ["Work", "work"],
  ["Approach", "approach"],
  ["Skills", "skills"],
  ["Education", "credentials"],
  ["About", "about"],
];

const skillGroups = [
  { title: "Platforms", skills: ["Android applications", "Web applications"] },
  { title: "Languages", skills: ["Python", "JavaScript", "HTML", "CSS"] },
  { title: "Tools & frameworks", skills: ["React", "Tailwind CSS", "Git", "GitHub"] },
  { title: "Exploring", skills: ["AI/ML", "Firebase", "Databases", "UI/UX"] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    document.body.style.overflow = activeProject ? "hidden" : "";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeProject]);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#15191d]/95 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 md:px-8">
          <a href="#top" className="text-sm font-semibold tracking-[0.18em]" aria-label="Go to top">
            JR<span className="text-[#d4a875]">.</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="nav-link">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:jishnurahegaonkar@gmail.com"
            className="hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-medium transition hover:border-[#d4a875] md:inline-flex"
          >
            Get in touch
            <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center text-white md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#15191d] px-5 py-5 text-white md:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map(([label, id]) => (
                <a key={id} href={`#${id}`} className="text-lg" onClick={closeMenu}>
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero-surface relative overflow-hidden px-5 pb-20 pt-32 text-white md:px-8 md:pb-28 md:pt-40">
          <div className="hero-grid absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 md:grid-cols-[1fr_300px]">
            <div className="relative z-10">
              <p className="mb-6 flex items-center gap-3 text-sm font-medium text-white/65">
                <span className="size-2 rounded-full bg-[#a7c7ad]" />
                Computer Science student · Developer · Nanded, India
              </p>
              <h1 className="max-w-[820px] text-[clamp(4.2rem,9vw,8.6rem)] font-semibold leading-[0.86] tracking-[-0.07em]">
                Jishnu
                <br />
                <span className="text-[#d4a875]">Rahegaonkar.</span>
              </h1>
              <p className="mt-8 max-w-[580px] text-lg leading-8 text-white/70 md:text-xl">
                I build across Android and web, work with Python, and explore AI/ML. I enjoy taking ideas
                from first sketch to working software—and learning through the build, break, and debug cycle.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="assets/docs/Jishnu_Rahegaonkar_CV.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[#d4a875] px-5 py-3 text-sm font-semibold text-[#17191b] transition hover:bg-white"
                >
                  <Download size={16} />
                  Download résumé
                </a>
                <a
                  href="https://github.com/JishnuDevTech"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-button icon-button-dark"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/jishnu-rahegaonkar/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-button icon-button-dark"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://x.com/JRahegaonkar"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-button icon-button-dark"
                  aria-label="X"
                >
                  <span className="text-base font-medium">𝕏</span>
                </a>
              </div>
            </div>
            <aside className="hero-snapshot" aria-label="Portfolio at a glance">
              <p className="hero-snapshot-title">Portfolio at a glance</p>
              <div className="hero-snapshot-row">
                <strong>03</strong>
                <span>documented projects</span>
              </div>
              <div className="hero-snapshot-row">
                <strong>10+</strong>
                <span>hackathons</span>
              </div>
              <div className="hero-snapshot-row">
                <strong>01</strong>
                <span>diploma in progress</span>
              </div>
            </aside>
          </div>
          <div className="relative mx-auto mt-16 flex max-w-[1180px] items-center justify-between border-t border-white/15 pt-5 text-xs uppercase tracking-[0.16em] text-white/45">
            <span>Portfolio · 2026</span>
            <a href="#work" className="transition hover:text-white">Scroll to selected work ↓</a>
          </div>
        </section>

        <section id="work" className="border-t border-black/10">
          <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="section-kicker">Selected work · 03</p>
                <h2 className="mt-2 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Projects with a purpose.</h2>
              </div>
              <span className="hidden text-sm text-[#777770] md:block">2025 — Present</span>
            </div>

            <div className="project-list">
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className={`project-card reveal group grid overflow-hidden md:grid-cols-[1.2fr_0.8fr] ${index % 2 ? "md:grid-cols-[0.8fr_1.2fr]" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className={`project-image aspect-[16/10] overflow-hidden text-left md:aspect-auto ${index % 2 ? "md:order-2" : ""}`}
                    aria-label={`View ${project.title} details`}
                  >
                    <img
                      src={project.cover}
                      alt={`${project.title} project preview`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.015]"
                    />
                  </button>
                  <div className="flex flex-col justify-between p-6 md:p-9">
                    <div>
                      <div className="mb-8 flex items-center justify-between text-xs font-medium uppercase tracking-[0.14em] text-[#777770]">
                        <span>{project.type}</span>
                        <span>0{index + 1} / 0{projects.length}</span>
                      </div>
                      <h3 className="text-3xl font-semibold tracking-[-0.035em]">{project.title}</h3>
                      <p className="mt-4 leading-7 text-[#60605a]">{project.summary}</p>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <span key={item} className="tag">
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="project-action"
                          >
                            Live project
                            <ArrowUpRight size={16} />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="project-action"
                        >
                          Details
                          <ArrowUpRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="approach-section">
          <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-24">
            <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="section-kicker !text-[#d4a875]">Why I build</p>
                <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-[1.04] tracking-[-0.045em] md:text-5xl">
                  Useful first.
                  <br />
                  Thoughtful always.
                </h2>
              </div>
              <div>
                <p className="max-w-2xl text-lg leading-8 text-white/70">
                  I like taking an idea and seeing if I can make it useful. That means understanding the
                  problem, choosing tools that fit—from Android and web development to Python and early
                  AI/ML exploration—and iterating through testing and debugging. Across 10+ hackathons,
                  I’ve kept coming back to that process: think, build, break, debug, repeat.
                </p>
                <div className="mt-10 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-3">
                  {[
                    ["01", "Start with the problem"],
                    ["02", "Make the main action clear"],
                    ["03", "Build for real screens"],
                  ].map(([number, principle]) => (
                    <div key={number} className="reveal flex gap-3">
                      <span className="text-xs text-[#d4a875]">{number}</span>
                      <span className="text-sm text-white/85">{principle}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="skills-section">
          <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-24">
            <div className="mb-10 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end">
              <p className="section-kicker">Skills & tools</p>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">My working toolkit.</h2>
                <p className="max-w-sm text-sm leading-6 text-[#70716d]">
                  A practical set of technologies I use across current projects and learning.
                </p>
              </div>
            </div>
            <div className="grid border-t border-black/10 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group, index) => {
                const Icon = [Layers3, Code2, GitBranch, Database][index];
                return (
                  <div key={group.title} className="skill-group reveal border-b border-black/10 py-6 sm:px-5 lg:border-b-0 lg:border-r first:sm:pl-0 last:lg:border-r-0">
                    <Icon size={20} strokeWidth={1.6} className="mb-5 text-[#946b3e]" />
                    <h3 className="text-sm font-semibold">{group.title}</h3>
                    <ul className="mt-4 space-y-2 text-sm text-[#666762]">
                      {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="credentials" className="credentials-section">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-20 md:grid-cols-[0.7fr_1.3fr] md:px-8 md:py-24">
            <div>
              <p className="section-kicker !text-[#d4a875]">Education & credentials</p>
              <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-[1.04] tracking-[-0.045em] md:text-5xl">
                The foundation behind the work.
              </h2>
            </div>
            <div className="credential-list">
              {credentials.map((item) => (
                <article key={item.title} className="credential-row reveal">
                  <div className="credential-mark" aria-hidden="true">EDU</div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d4a875]">
                        {item.category}
                      </span>
                      <span className="text-xs text-white/50">{item.status}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-medium">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-20 md:grid-cols-[0.75fr_1.25fr] md:items-center md:px-8 md:py-28">
            <div className="about-photo-frame reveal">
              <img
                src="/assets/profile/about.jpg"
                alt="Jishnu Rahegaonkar"
                className="about-photo"
                loading="lazy"
              />
              <div className="about-photo-caption">
                <span>Jishnu Rahegaonkar</span>
                <span>Computer Science student</span>
              </div>
            </div>
            <div className="md:pl-10">
              <p className="section-kicker">A little about me</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] md:text-6xl">
                Learning the craft by making things that work.
              </h2>
              <div className="mt-7 max-w-2xl space-y-4 text-[#60605a]">
                <p className="leading-7">
                  I’m pursuing a Diploma in Computer Science and Engineering and building across Android,
                  web, and Python. I’m also exploring AI/ML and enjoy experimenting with technology beyond
                  a single platform or stack.
                </p>
                <p className="leading-7">
                  I’ve taken part in 10+ hackathons, where I’ve put ideas into practice under tight timelines.
                  My favorite part is the full cycle: make something work, find what breaks, then improve it.
                </p>
              </div>
              <div className="mt-8 grid gap-4 border-t border-black/10 pt-5 sm:grid-cols-2">
                <div>
                  <span className="snapshot-label">Currently focused on</span>
                  <p className="mt-2 text-sm font-medium">Android, web & AI/ML exploration</p>
                </div>
                <div>
                  <span className="snapshot-label">Based in</span>
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium">
                    <MapPin size={15} /> Nanded, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="text-sm text-[#777770]">© 2026 Jishnu Rahegaonkar</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="https://github.com/JishnuDevTech" target="_blank" rel="noreferrer" className="footer-link">GitHub</a>
            <a href="https://www.linkedin.com/in/jishnu-rahegaonkar/" target="_blank" rel="noreferrer" className="footer-link">LinkedIn</a>
            <a href="https://x.com/JRahegaonkar" target="_blank" rel="noreferrer" className="footer-link">X</a>
            <a href="mailto:jishnurahegaonkar@gmail.com" className="flex items-center gap-2 text-sm font-medium">
              <Mail size={16} />
              Email
            </a>
          </div>
        </div>
      </footer>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm md:items-center md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} case study`}
          onMouseDown={(event) => event.target === event.currentTarget && setActiveProject(null)}
        >
          <div className="max-h-[92vh] w-full max-w-[900px] overflow-y-auto rounded-t-[28px] bg-[#f5f5f2] md:rounded-[28px]">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-[#f5f5f2]/95 px-6 py-4 backdrop-blur-xl">
              <p className="text-sm font-medium">{activeProject.title}</p>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="icon-button"
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 md:p-8">
              <div className="grid gap-8 md:grid-cols-[1fr_0.55fr]">
                <div>
                  <p className="section-kicker">Case study</p>
                  <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em]">{activeProject.title}</h2>
                </div>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-fit items-center justify-center gap-2 rounded-full bg-[#171713] px-5 py-3 text-sm font-medium text-white"
                  >
                    Visit project
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
              <div className="mt-8 grid gap-7 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold">Overview</h3>
                  <p className="mt-2 leading-7 text-[#60605a]">{activeProject.summary}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold">What it includes</h3>
                  <ul className="mt-2 space-y-2 leading-7 text-[#60605a]">
                    {activeProject.features.map((feature) => <li key={feature}>— {feature}</li>)}
                  </ul>
                </div>
              </div>
              <div className="mt-8 grid gap-4">
                {activeProject.screenshots.map((screenshot) => (
                  <img
                    key={screenshot}
                    src={screenshot}
                    alt={`${activeProject.title} interface`}
                    className="w-full rounded-xl border border-black/10"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
