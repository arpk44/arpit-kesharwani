import { useState } from 'react';
import { Printer, Sparkles } from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  RESUME_TRACKS,
  ResumeLens,
  SKILLS_GROUPS,
} from '../data/profile';

const LENSES: ResumeLens[] = ['master', 'compe', 'cyber', 'consulting'];

export function ResumeSection() {
  const [lens, setLens] = useState<ResumeLens>('master');
  const config = RESUME_TRACKS[lens];

  const orderedExperiences = config.experienceOrder
    .map((id) => EXPERIENCES.find((e) => e.id === id))
    .filter((e): e is (typeof EXPERIENCES)[number] => Boolean(e));

  const orderedProjects = config.projectOrder
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  return (
    <section id="resume" className="section container">
      <div className="section-head no-print">
        <div>
          <span className="section-index mono">05 — RESUME STUDIO</span>
          <h2 className="section-title serif">Tailored spec sheet, strictly one page.</h2>
        </div>
        <button
          className="btn-primary mono"
          onClick={() => window.print()}
        >
          <Printer size={14} /> Print / Save PDF
        </button>
      </div>

      {/* Lens Switcher */}
      <div className="resume-toolbar no-print">
        <div className="filter-row" role="tablist" aria-label="Resume focus track">
          {LENSES.map((id) => (
            <button
              key={id}
              role="tab"
              aria-selected={lens === id}
              className={`filter-pill mono ${lens === id ? 'is-active' : ''}`}
              onClick={() => setLens(id)}
            >
              {RESUME_TRACKS[id].label}
            </button>
          ))}
        </div>
        <span className="resume-lens-note mono">
          <Sparkles size={12} /> {config.subtitle}
        </span>
      </div>

      {/* Crisp Printable 1-Page Sheet */}
      <div className="resume-sheet">
        <div className="rs-header">
          <div>
            <h3 className="rs-name serif">{PROFILE.name}</h3>
            <p className="rs-summary">{config.summary}</p>
          </div>
          <div className="rs-contact mono">
            <span>{PROFILE.contact.email}</span>
            <span>{PROFILE.contact.phone}</span>
            <span>{PROFILE.contact.linkedinDisplay}</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>

        <div className="rs-block">
          <h4 className="rs-sec mono">EDUCATION</h4>
          <div className="rs-row">
            <div>
              <strong>{PROFILE.school}</strong> — {PROFILE.degree}
              <span className="rs-sub">
                GPA: {PROFILE.gpa} · Concentrations: {PROFILE.concentrations.join(' & ')}
              </span>
            </div>
            <span className="rs-date mono">{PROFILE.gradDate}</span>
          </div>
        </div>

        <div className="rs-block">
          <h4 className="rs-sec mono">EXPERIENCE</h4>
          {orderedExperiences.map((exp) => (
            <div key={exp.id} className="rs-entry">
              <div className="rs-row">
                <div>
                  <strong>{exp.company}</strong> · <em>{exp.role}</em>
                </div>
                <span className="rs-date mono">
                  {exp.dates} · {exp.location}
                </span>
              </div>
              <ul className="rs-bullets">
                {exp.bullets.slice(0, exp.id === 'ibm' ? 1 : 2).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rs-block">
          <h4 className="rs-sec mono">SELECTED PROJECTS</h4>
          {orderedProjects.map((proj) => (
            <div key={proj.id} className="rs-entry">
              <div className="rs-row">
                <div>
                  <strong>{proj.title}</strong> ·{' '}
                  <span className="rs-stack mono">{proj.stack.slice(0, 4).join(', ')}</span>
                </div>
                <span className="rs-date mono">
                  {proj.context} · {proj.date}
                </span>
              </div>
              <ul className="rs-bullets">
                <li>{proj.architecture[0]}</li>
                <li>{proj.outcomes[0]}</li>
              </ul>
            </div>
          ))}
        </div>

        {config.includeLeadership && (
          <div className="rs-block">
            <h4 className="rs-sec mono">LEADERSHIP</h4>
            {LEADERSHIP.map((lead) => (
              <div key={lead.id} className="rs-entry">
                <div className="rs-row">
                  <div>
                    <strong>{lead.org}</strong> · <em>{lead.role}</em>
                  </div>
                  <span className="rs-date mono">{lead.dates}</span>
                </div>
                <ul className="rs-bullets">
                  <li>{lead.bullets[0]}</li>
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="rs-block rs-block-last">
          <h4 className="rs-sec mono">TECHNICAL SKILLS &amp; CERTIFICATIONS</h4>
          <div className="rs-skills">
            {SKILLS_GROUPS.slice(0, 3).map((grp) => (
              <p key={grp.label}>
                <strong>{grp.label}:</strong> {grp.items.join(', ')}
              </p>
            ))}
            <p>
              <strong>Certifications:</strong>{' '}
              {CERTIFICATIONS.map((c) => `${c.issuer} ${c.name}`).join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
