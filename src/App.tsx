import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Play,
  Users,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILLS_INDEX,
  TrackId,
} from './data/profile';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ResumeSection } from './components/ResumeSection';
import { CertLogo, OrgLogo } from './components/BrandLogos';
import { DjDeck } from './components/DjDeck';
import { MusicDrawer } from './components/MusicDrawer';
import { TravelDrawer } from './components/TravelDrawer';
import { PhotoCollage, PhotoLightbox } from './components/PhotoCollage';
import { PhotoSlot } from './data/photos';

const TRACK_FILTERS: { id: TrackId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Security' },
  { id: 'systems', label: 'Systems & HW' },
  { id: 'ai', label: 'AI & Data' },
];

const SECTION_IDS = ['experience', 'projects', 'life', 'resume', 'contact'];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [activeSection, setActiveSection] = useState('experience');
  const [activeTrack, setActiveTrack] = useState<TrackId | 'all'>('all');
  const [expandedExp, setExpandedExp] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoSlot | null>(null);
  const [musicOpen, setMusicOpen] = useState(false);
  const [travelOpen, setTravelOpen] = useState(false);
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
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onNavigate={navigateTo}
      />

      <main>
        <Hero onNavigate={navigateTo} />

        {/* EXPERIENCE & LEADERSHIP */}
        <section id="experience" className="section container">
          <div className="section-head">
            <h2 className="section-title">Experience</h2>
            <span className="section-note mono">Work, research, and leadership</span>
          </div>

          <div className="exp-list">
            {EXPERIENCES.map((exp) => {
              const isOpen = expandedExp === exp.id;
              return (
                <article key={exp.id} className={`exp-row ${isOpen ? 'is-open' : ''}`}>
                  <button
                    className="exp-trigger"
                    onClick={() => setExpandedExp(isOpen ? null : exp.id)}
                    aria-expanded={isOpen}
                  >
                    <div className="exp-left">
                      <OrgLogo id={exp.id} />
                      <div className="exp-copy">
                        <div className="exp-name-line">
                          <h3 className="exp-company">{exp.company}</h3>
                          <span className="exp-role-inline">{exp.role}</span>
                        </div>
                        <p className="exp-impact">{exp.impact}</p>
                      </div>
                    </div>

                    <div className="exp-right mono">
                      <span>{exp.dates}</span>
                      <ChevronDown
                        size={15}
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
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          <div className="skills-index">
            {SKILLS_INDEX.map((row) => (
              <div key={row.label} className="skills-row">
                <span className="skills-cat mono">{row.label}</span>
                <span className="skills-val">{row.items}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SELECTED WORK */}
        <section id="projects" className="section container">
          <div className="section-head">
            <h2 className="section-title">Selected Work</h2>
            <div className="filter-tabs" role="group" aria-label="Filter projects">
              {TRACK_FILTERS.map((f) => (
                <button
                  key={f.id}
                  className={`filter-tab ${activeTrack === f.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTrack(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-list">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                className="project-row"
                onClick={() => setSelectedProject(project)}
              >
                <div className="pr-left">
                  <div className="pr-title-line">
                    <h3 className="pr-title">{project.title}</h3>
                    <span className="pr-cat">{project.diagramLabel}</span>
                    {project.youtubeId && (
                      <span className="pr-badge-video mono">
                        <Play size={9} /> Video
                      </span>
                    )}
                  </div>
                  <p className="pr-sub">{project.subtitle}</p>
                </div>

                <div className="pr-right">
                  <span className="pr-meta mono">{project.stack.slice(0, 2).join(' · ')}</span>
                  <span className="pr-open">
                    {project.demoType ? 'Open' : 'View'} <ArrowUpRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* OUTSIDE THE SCREEN — Playable DJ deck, Half Marathon, Passport Travel, SGA */}
        <section id="life" className="section container">
          <div className="section-head">
            <h2 className="section-title">Outside the screen</h2>
            <span className="section-note mono">Side quests &amp; current rotation</span>
          </div>

          <div className="life-bento">
            <DjDeck onOpenMusic={() => setMusicOpen(true)} />

            <div className="life-card life-run">
              <span className="life-kicker mono">NEXT MILESTONE</span>
              <div className="run-stat-line">
                <span className="run-big">13.1</span>
                <span className="run-unit mono">MILES · SPRING 2027</span>
              </div>
              <h3 className="life-card-title">Half marathon training</h3>
              <div className="run-bar" aria-hidden="true">
                <div className="run-bar-fill" />
              </div>
              <p className="life-card-note">
                Building base mileage around Midtown Atlanta — favorite way to reset the brain.
              </p>
            </div>

            <button
              type="button"
              className="life-card life-clickable"
              onClick={() => setTravelOpen(true)}
              aria-label="Open interactive travel map of 33 cities"
            >
              <div className="life-card-top-row">
                <span className="life-kicker mono">
                  <Compass size={12} /> 43 CITIES · 8 COUNTRIES
                </span>
                <span className="card-open-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <h3 className="life-card-title">Traveling</h3>
              <div className="stamp-row">
                {PROFILE.travelSpots.map((spot) => (
                  <div key={spot.city} className="travel-stamp">
                    <MapPin size={11} />
                    <strong>{spot.city}</strong>
                    <span className="mono">{spot.tag}</span>
                  </div>
                ))}
              </div>
              <p className="life-card-note">
                Click to open my interactive world map &amp; travel photos — Tokyo, Agra, Dubai,
                Paris, Toronto, Miami, Chicago &amp; more.
              </p>
            </button>

            <div className="life-card">
              <span className="life-kicker mono">
                <Users size={12} /> CAMPUS
              </span>
              <h3 className="life-card-title">Student gov &amp; consulting</h3>
              <p className="life-card-note">
                FreshGA member &amp; GT SGA Accelerator (planning 500+ student events), plus
                Undergraduate Consulting Club @ GT (UCC).
              </p>
            </div>
          </div>

          <div className="certs-block">
            <span className="certs-heading mono">CERTIFICATIONS</span>
            <div className="certs-grid">
              {CERTIFICATIONS.map((c) => (
                <div key={c.name} className="cert-item">
                  <div className="cert-logo-box">
                    <CertLogo issuer={c.issuer} />
                  </div>
                  <div className="cert-meta">
                    <span className="cert-name">{c.name}</span>
                    <span className="cert-issuer">{c.issuer}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACTUAL UPLOADED RESUME PDF */}
        <ResumeSection />

        {/* PHOTO FRAME STRIP (now placed below Resume) */}
        <section id="photos" className="section container">
          <div className="section-head">
            <h2 className="section-title">Snapshots</h2>
            <span className="section-note mono">Click any photo to zoom</span>
          </div>
          <div className="snapshots-wrap">
            <PhotoCollage onOpenPhoto={setSelectedPhoto} />
          </div>
        </section>

        {/* FOOTER / CONTACT */}
        <footer id="contact" className="footer-wrap container">
          <div className="footer-cta">
            <h2 className="footer-title">Say hello.</h2>
            <div className="footer-links">
              <a href={`mailto:${PROFILE.contact.email}`} className="text-link">
                <Mail size={14} /> {PROFILE.contact.email}
              </a>
              <button onClick={copyEmail} className="copy-mini" aria-label="Copy email">
                {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
              </button>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                <Github size={14} /> GitHub
              </a>
              <a href={PROFILE.contact.phoneHref} className="text-link">
                <Phone size={14} /> {PROFILE.contact.phone}
              </a>
            </div>
          </div>
          <div className="footer-bottom mono">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span>{PROFILE.location} · {atlTime}</span>
          </div>
        </footer>
      </main>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => cycleProject(-1)}
        onNext={() => cycleProject(1)}
      />

      <MusicDrawer open={musicOpen} onClose={() => setMusicOpen(false)} />
      <TravelDrawer open={travelOpen} onClose={() => setTravelOpen(false)} />
      <PhotoLightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
