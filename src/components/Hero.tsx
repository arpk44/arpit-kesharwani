import { Mail, Linkedin, Github, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { HERO_PHOTO, PhotoSlot } from '../data/photos';
import { PhotoCollage, PhotoLightbox, resolvePhotoUrl } from './PhotoCollage';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [activePhoto, setActivePhoto] = useState<PhotoSlot | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="top" className="hero container">
      <div className="hero-grid fade-up">
        <div className="hero-copy">
          <h1 className="hero-name">{PROFILE.name}</h1>
          <p className="hero-italic">{PROFILE.italicTagline}</p>
          <p className="hero-sub">{PROFILE.shortBio}</p>

          <div className="hero-links-row">
            <a href={`mailto:${PROFILE.contact.email}`} className="text-link">
              <Mail size={14} /> {PROFILE.contact.email}
            </a>
            <button
              onClick={handleCopyEmail}
              className="copy-mini"
              title="Copy email"
              aria-label="Copy email address"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
            <span className="link-dot" aria-hidden="true">·</span>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <Linkedin size={14} /> LinkedIn
            </a>
            <span className="link-dot" aria-hidden="true">·</span>
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <Github size={14} /> GitHub
            </a>
            <span className="link-dot" aria-hidden="true">·</span>
            <button className="text-link link-accent" onClick={() => onNavigate('resume')}>
              Resume ↓
            </button>
          </div>
        </div>

        {/* Feature polaroid balancing the right side of the Hero */}
        <div className="hero-feature-wrap">
          <button
            type="button"
            className="polaroid hero-polaroid"
            style={{ transform: `rotate(${HERO_PHOTO.rotation}deg)` }}
            onClick={() => setActivePhoto(HERO_PHOTO)}
            aria-label={`View photo: ${HERO_PHOTO.caption}`}
          >
            <div className="polaroid-frame hero-photo-frame">
              <img
                src={resolvePhotoUrl(HERO_PHOTO.src)}
                alt={HERO_PHOTO.caption}
                className="polaroid-img"
                style={{ objectPosition: HERO_PHOTO.objectPosition }}
              />
            </div>
            <div className="polaroid-caption">
              <span className="pc-cap-main">{HERO_PHOTO.caption}</span>
              <span className="pc-cap-sub mono">{HERO_PHOTO.subcaption}</span>
            </div>
          </button>
        </div>
      </div>

      <div className="hero-gallery fade-up delay-1">
        <PhotoCollage onOpenPhoto={setActivePhoto} />
      </div>

      <PhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </section>
  );
}
