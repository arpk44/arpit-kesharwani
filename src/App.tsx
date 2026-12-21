import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Copy,
  Linkedin,
  Lock,
  Mail,
  Phone,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  INTERESTS,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILLS_GROUPS,
  TrackId,
} from './data/profile';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectDrawer } from './components/ProjectDrawer';
import { PhotoCollage } from './components/PhotoCollage';
import { ResumeSection } from './components/ResumeSection';

const TRACK_FILTERS: { id: TrackId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'hardware', label: 'Hardware & Embedded' },
  { id: 'security', label: 'Security' },
  { id: 'ai', label: 'AI & Data' },
  { id: 'algorithms', label: 'Algorithms' },
];

const SECTION_IDS = ['experience', 'projects', 'leadership', 'about', 'resume', 'contact'];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState('experience');
  const [activeTrack, setActiveTrack] = useState<TrackId | 'all'>('all');
  const [expandedExp, setExpandedExp] = useState<string | null>('md-chamber');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [atlTime, setAtlTime] = useState('');

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Live Atlanta clock (nod to Namish's live footer clock)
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

  // Scroll-synced active navigation dot
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-28% 0px -58% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Keyboard navigation inside drawer (Esc / ArrowLeft / ArrowRight)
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
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredProjects =
    activeTrack === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.tracks.includes(activeTrack));

  const cycleProject = (delta: number) => {
    if (!selectedProject) return;
    const list = PROJECTS;
    const idx = list.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (idx + delta + list.length) % list.length;
    setSelectedProject(list[nextIdx]);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="app-shell">
      <div className="dot-bg no-print" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onNavigate={navigateTo}
      />

      <main>
        <Hero
          activeTrack={activeTrack}
          onSelectTrack={(track) => setActiveTrack(track)}
          onNavigate={navigateTo}
        />

        {/* 01 — EXPERIENCE */}
        <section id="experience" className="section container no-print">
          <div className="section-head">
            <div>
              <span className="section-index mono">01 — EXPERIENCE</span>
              <h2 className="section-title serif">
                Labs, industry &amp; public-sector work.
              </h2>
            </div>
            <span className="section-aside mono">
              {EXPERIENCES.length} ROLES · CLICK TO EXPAND
            </span>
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
                      <span className="exp-code mono">{exp.shortCode}</span>
                      <div className="exp-title-group">
                        <div className="exp-name-line">
                          <h3 className="exp-company serif">{exp.company}</h3>
                          {exp.status === 'incoming' && (
                            <span className="status-badge mono status-incoming">
                              INCOMING
                            </span>
                          )}
                          {exp.status === 'current' && (
                            <span className="status-badge mono status-current">
                              PRESENT
                            </span>
                          )}
                        </div>
                        <p className="exp-role mono">{exp.role}</p>
                      </div>
                    </div>

                    <div className="exp-right mono">
                      <span className="exp-dates">{exp.dates}</span>
                      <span className="exp-loc">{exp.location}</span>
                      <ChevronDown
                        size={15}
                        className={`exp-chevron ${isOpen ? 'is-rotated' : ''}`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="exp-details">
                      <p className="exp-summary">{exp.summary}</p>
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

        {/* 02 — SELECTED WORK */}
        <section id="projects" className="section container no-print">
          <div className="section-head">
            <div>
              <span className="section-index mono">02 — SELECTED WORK</span>
              <h2 className="section-title serif">
                Systems, hardware builds &amp; AI tools.
              </h2>
            </div>
            <span className="section-aside mono">
              CLICK ANY NODE FOR FULL LOG
            </span>
          </div>

          <div className="filter-row" role="group" aria-label="Filter projects by domain">
            {TRACK_FILTERS.map((f) => {
              const count =
                f.id === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.tracks.includes(f.id as TrackId)).length;
              return (
                <button
                  key={f.id}
                  className={`filter-pill mono ${activeTrack === f.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTrack(f.id)}
                >
                  {f.label} <span className="pill-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                className="project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="pc-top mono">
                  <div className="pc-refs">
                    <span className="node-ref">{project.refDes}</span>
                    <span>{project.diagramLabel}</span>
                  </div>
                  <span className="pc-date">{project.date}</span>
                </div>

                <div className="pc-body">
                  <div className="pc-title-line">
                    <h3 className="pc-title serif">{project.title}</h3>
                    {project.privateCoursework && (
                      <span
                        className="private-tag mono"
                        title="Architecture & interactive visual only — source code private per honor code"
                      >
                        <Lock size={10} /> COURSEWORK
                      </span>
                    )}
                  </div>
                  <p className="pc-subtitle">{project.subtitle}</p>
                </div>

                <div className="pc-metrics">
                  {project.metrics.slice(0, 2).map((m) => (
                    <div key={m.label} className="pc-metric">
                      <span className="pc-metric-val mono">{m.value}</span>
                      <span className="pc-metric-lbl mono">{m.label}</span>
                    </div>
                  ))}
                </div>

                <div className="pc-bottom">
                  <div className="pc-stack mono">
                    {project.stack.slice(0, 3).join(' · ')}
                  </div>
                  <span className="pc-open mono">
                    {project.demoType ? 'OPEN + SIM' : 'OPEN LOG'}{' '}
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 03 — LEADERSHIP & CREDENTIALS */}
        <section id="leadership" className="section container no-print">
          <div className="section-head">
            <div>
              <span className="section-index mono">03 — LEADERSHIP &amp; HONORS</span>
              <h2 className="section-title serif">
                Mentorship, campus governance &amp; credentials.
              </h2>
            </div>
          </div>

          <div className="lead-grid">
            {LEADERSHIP.map((item) => (
              <article key={item.id} className="lead-card">
                <div className="lead-top mono">
                  <span className="lead-highlight">{item.highlight}</span>
                  <span>{item.dates}</span>
                </div>
                <h3 className="lead-org serif">{item.org}</h3>
                <p className="lead-role mono">{item.role}</p>
                <ul className="lead-bullets">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="cert-strip">
            <div className="cert-header mono">
              <Award size={14} /> CERTIFICATIONS &amp; PROGRAMS
            </div>
            <div className="cert-grid">
              {CERTIFICATIONS.map((c) => (
                <div key={c.name} className="cert-card">
                  <span className="cert-issuer mono">{c.issuer}</span>
                  <span className="cert-name">{c.name}</span>
                  <span className="cert-cat mono">{c.category}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-panel">
            {SKILLS_GROUPS.map((grp) => (
              <div key={grp.label} className="skills-col">
                <h4 className="skills-label mono">{grp.label}</h4>
                <div className="tag-row">
                  {grp.items.map((item) => (
                    <span key={item} className="tag mono">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 — ABOUT & PERSONALITY */}
        <section id="about" className="section container no-print">
          <div className="section-head">
            <div>
              <span className="section-index mono">04 — BEYOND THE TERMINAL</span>
              <h2 className="section-title serif">
                The person behind the schematics.
              </h2>
            </div>
            <span className="section-aside mono">
              GEORGIA TECH · CLASS OF 2028
            </span>
          </div>

          <div className="about-layout">
            <div className="about-text">
              {PROFILE.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}

              <div className="coursework-box">
                <span className="cw-title mono">SELECTED COURSEWORK</span>
                <p className="cw-list mono">{PROFILE.coursework.join(' · ')}</p>
              </div>
            </div>

            <div className="interests-grid">
              {INTERESTS.map((card) => (
                <div key={card.id} className="interest-card">
                  <div className="ic-top mono">
                    <span>{card.index}</span>
                    <span>{card.detail}</span>
                  </div>
                  <h3 className="ic-title serif">{card.label}</h3>
                  <p className="ic-desc">{card.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Alan Xie–inspired Polaroid Collage ready for Arpit's photos */}
          <PhotoCollage />
        </section>

        {/* 05 — INTERACTIVE RESUME STUDIO */}
        <ResumeSection />

        {/* 06 — CONTACT & FOOTER */}
        <section id="contact" className="section contact-section container no-print">
          <span className="section-index mono">06 — GET IN TOUCH</span>
          <h2 className="contact-title serif">
            Always down to talk hardware, security, policy, or a good run route.
          </h2>

          <div className="contact-grid">
            <div className="contact-card">
              <span className="cc-label mono">EMAIL</span>
              <a href={`mailto:${PROFILE.contact.email}`} className="cc-value">
                <Mail size={15} /> {PROFILE.contact.email}
              </a>
              <button className="cc-action mono" onClick={copyEmail}>
                {copiedEmail ? (
                  <>
                    <Check size={12} /> COPIED
                  </>
                ) : (
                  <>
                    <Copy size={12} /> COPY ADDRESS
                  </>
                )}
              </button>
            </div>

            <div className="contact-card">
              <span className="cc-label mono">LINKEDIN</span>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="cc-value"
              >
                <Linkedin size={15} /> {PROFILE.contact.linkedinDisplay}
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="cc-action mono"
              >
                CONNECT <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="contact-card">
              <span className="cc-label mono">PHONE</span>
              <a href={PROFILE.contact.phoneHref} className="cc-value">
                <Phone size={15} /> {PROFILE.contact.phone}
              </a>
              <span className="cc-action mono">ATLANTA, GA · ET</span>
            </div>
          </div>

          {/* Engineering title-block footer (nod to Brandon + Namish) */}
          <footer className="footer mono">
            <div className="footer-left">
              <span className="chip-mark chip-sm">{PROFILE.monogram}</span>
              <span>© {new Date().getFullYear()} ARPIT KESHARWANI</span>
            </div>
            <div className="footer-center">
              <span>DOC: PORTFOLIO</span>
              <span>·</span>
              <span>GRAD: 2028</span>
              <span>·</span>
              <span>SHEET 1 OF 1</span>
            </div>
            <div className="footer-right">
              <span>ATL {atlTime}</span>
            </div>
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
