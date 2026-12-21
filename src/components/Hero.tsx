import { ArrowRight, Mail, Linkedin, Github, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { PhotoCollage } from './PhotoCollage';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="top" className="hero container no-print">
      <div className="hero-top fade-up">
        <div className="hero-badges mono">
          <span className="incoming-pill">
            <span className="pulse-dot" />
            {PROFILE.incomingBadge}
          </span>
          <span className="meta-pill">Georgia Tech · CompE ’28</span>
          <span className="meta-pill">GPA 3.8</span>
          <span className="meta-pill">{PROFILE.location}</span>
        </div>

        <h1 className="hero-headline">{PROFILE.headline}</h1>

        <p className="hero-intro">{PROFILE.intro}</p>

        <div className="hero-actions-row">
          <button
            className="btn-primary"
            onClick={() => onNavigate('projects')}
          >
            See my work <ArrowRight size={15} />
          </button>
          <button
            className="btn-secondary"
            onClick={() => onNavigate('resume')}
          >
            1-Page Resume
          </button>

          <div className="hero-socials">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="social-chip"
              title={PROFILE.contact.email}
            >
              <Mail size={14} /> Email
            </a>
            <button
              onClick={handleCopyEmail}
              className="social-icon-btn"
              title="Copy email"
              aria-label="Copy email address"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-chip"
            >
              <Linkedin size={14} /> LinkedIn
            </a>
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="social-chip"
            >
              <Github size={14} /> GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Real personality-forward polaroids brought right up to the fold! */}
      <div className="hero-gallery fade-up delay-1">
        <PhotoCollage />
      </div>
    </section>
  );
}
