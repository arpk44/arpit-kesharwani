import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Copy,
  Github,
  Linkedin,
  Lock,
  Mail,
  Phone,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  HOBBIES,
  PROFILE,
  PROJECTS,
  ProjectItem,
  TrackId,
} from './data/profile';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ResumeSection } from './components/ResumeSection';

const TRACK_FILTERS: { id: TrackId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Security' },
  { id: 'systems', label: 'Systems & HW' },
  { id: 'ai', label: 'AI & Data' },
];

const SECTION_IDS = ['projects', 'experience', 'life', 'resume', 'contact'];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeSection, setActiveSection] = useState('projects');
  const [activeTrack, setActiveTrack] = useState<TrackId | 'all'>('all');
  const [expandedExp, setExpandedExp] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [atlTime, setAtlTime] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-US', {
        timeZone: PROFILE.timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date());
      setAtlTime(formatted);
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowRight') cycleProject(1);
      if (e.key === 'ArrowLeft') cycleProject(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const navigateTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredProjects =
    activeTrack === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.tracks.includes(activeTrack));

  const cycleProject = (delta: number) => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    setSelectedProject(PROJECTS[(idx + delta + PROJECTS.length) % PROJECTS.length]);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="app-shell">
      <div className="ambient-grid no-print" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onNavigate={navigateTo}
      />

      <main>
        <Hero onNavigate={navigateTo} />

        {/* 01 · SELECTED WORK */}
        <section id="projects" className="section container no-print">
          <div className="section-head">
            <div>
              <span className="section-kicker mono">01 · SELECTED WORK</span>
              <h2 className="section-title">Things I’ve built &amp; shipped.</h2>
            </div>

            <div className="filter-row compact" role="group" aria-label="Filter projects">
              {TRACK_FILTERS.map((f) => (
                <button
                  key={f.id}
                  className={`filter-pill ${activeTrack === f.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTrack(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                className="project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="pc-top mono">
                  <span className="pc-badge">{project.diagramLabel}</span>
                  <span className="pc-date">{project.date}</span>
                </div>

                <div className="pc-main">
                  <div className="pc-title-line">
                    <h3 className="pc-title">{project.title}</h3>
                    {project.privateCoursework && (
                      <span className="private-tag mono" title="Source stays private per honor code">
                        <Lock size={10} /> COURSE
                      </span>
                    )}
                  </div>
                  <p className="pc-subtitle">{project.subtitle}</p>
                </div>

                <div className="pc-metrics">
                  {project.metrics.slice(0, 2).map((m) => (
                    <div key={m.label} className="pc-metric">
                      <span className="pc-metric-val">{m.value}</span>
                      <span className="pc-metric-lbl mono">{m.label}</span>
                    </div>
                  ))}
                </div>

                <div className="pc-bottom">
                  <span className="pc-stack mono">
                    {project.stack.slice(0, 3).join(' · ')}
                  </span>
                  <span className="pc-open">
                    {project.demoType ? 'Try demo' : 'Read more'}{' '}
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 02 · EXPERIENCE & LEADERSHIP (unified, zero repetition!) */}
        <section id="experience" className="section container no-print">
          <div className="section-head">
            <div>
              <span className="section-kicker mono">02 · EXPERIENCE &amp; LEADERSHIP</span>
              <h2 className="section-title">Where I’ve contributed.</h2>
            </div>
            <span className="section-aside mono">CLICK ANY ROW FOR DETAILS</span>
          </div>

          <div className="exp-list">
            {EXPERIENCES.map((exp) => {
              const isOpen = expandedExp === exp.id;
              return (
                <article
                  key={exp.id}
                  className={`exp-row ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    className="exp-trigger"
                    onClick={() => setExpandedExp(isOpen ? null : exp.id)}
                    aria-expanded={isOpen}
                  >
                    <div className="exp-left">
                      <span
                        className={`exp-code mono ${
                          exp.kind === 'leadership' ? 'code-lead' : ''
                        }`}
                      >
                        {exp.shortCode}
                      </span>
                      <div className="exp-copy">
                        <div className="exp-name-line">
                          <h3 className="exp-company">{exp.company}</h3>
                          {exp.status === 'incoming' && (
                            <span className="status-badge mono status-incoming">
                              INCOMING
                            </span>
                          )}
                          {exp.status === 'current' && (
                            <span className="status-badge mono status-current">
                              NOW
                            </span>
                          )}
                          {exp.kind === 'leadership' && (
                            <span className="status-badge mono status-lead">
                              LEADERSHIP
                            </span>
                          )}
                        </div>
                        <p className="exp-role">{exp.role}</p>
                        <p className="exp-impact">{exp.impact}</p>
                      </div>
                    </div>

                    <div className="exp-right mono">
                      <span>{exp.dates}</span>
                      <ChevronDown
                        size={16}
                        className={`exp-chevron ${isOpen ? 'is-rotated' : ''}`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="exp-details">
                      <ul className="exp-bullets">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <div className="tag-row">
                        {exp.tags.map((t) => (
                          <span key={t} className="tag mono">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* 03 · LIFE & CREDENTIALS */}
        <section id="life" className="section container no-print">
          <div className="section-head">
            <div>
              <span className="section-kicker mono">03 · OUTSIDE THE IDE</span>
              <h2 className="section-title">What keeps me energized.</h2>
            </div>
          </div>

          <div className="hobbies-grid">
            {HOBBIES.map((h) => (
              <div key={h.id} className="hobby-card">
                <span className="hobby-tag mono">{h.tag}</span>
                <h3 className="hobby-title">{h.title}</h3>
                <p className="hobby-note">{h.note}</p>
              </div>
            ))}
          </div>

          <div className="focus-strip">
            <span className="fs-label mono">FOCUS AREAS</span>
            <div className="tag-row">
              {PROFILE.focusAreas.map((area) => (
                <span key={area} className="focus-chip">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="creds-strip">
            <span className="fs-label mono">
              <Award size={13} /> CERTIFICATIONS
            </span>
            <div className="creds-row">
              {CERTIFICATIONS.map((c) => (
                <span key={c.name} className="cred-pill">
                  <strong>{c.issuer}</strong> · {c.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 04 · RESUME */}
        <ResumeSection />

        {/* CONTACT & FOOTER */}
        <section id="contact" className="section contact-section container no-print">
          <div className="contact-banner">
            <div>
              <span className="section-kicker mono">GET IN TOUCH</span>
              <h2 className="contact-title">
                Let’s build something worth talking about.
              </h2>
              <p className="contact-sub">
                Open to conversations about internships, engineering, cybersecurity,
                consulting — or a solid concert rec.
              </p>
            </div>

            <div className="contact-links">
              <div className="contact-email-row">
                <a href={`mailto:${PROFILE.contact.email}`} className="contact-btn-main">
                  <Mail size={15} /> {PROFILE.contact.email}
                </a>
                <button className="contact-copy" onClick={copyEmail} aria-label="Copy email">
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <div className="contact-row-sub">
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-chip"
                >
                  <Linkedin size={14} /> LinkedIn <ArrowUpRight size={12} />
                </a>
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-chip"
                >
                  <Github size={14} /> GitHub <ArrowUpRight size={12} />
                </a>
                <a href={PROFILE.contact.phoneHref} className="contact-chip">
                  <Phone size={14} /> {PROFILE.contact.phone}
                </a>
              </div>
            </div>
          </div>

          <footer className="footer mono">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span>{PROFILE.location} · {atlTime}</span>
          </footer>
        </section>
      </main>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => cycleProject(-1)}
        onNext={() => cycleProject(1)}
      />
    </div>
  );
}
