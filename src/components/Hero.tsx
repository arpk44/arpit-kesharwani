import { ArrowRight, Mail, Linkedin, MapPin, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { PROFILE, TOPOLOGY_LAYERS, TrackId } from '../data/profile';

interface HeroProps {
  activeTrack: TrackId | 'all';
  onSelectTrack: (track: TrackId) => void;
  onNavigate: (sectionId: string) => void;
}

export function Hero({ activeTrack, onSelectTrack, onNavigate }: HeroProps) {
  const [hoveredLayer, setHoveredLayer] = useState<TrackId | null>(null);
  const [copied, setCopied] = useState(false);

  const focusedLayer = hoveredLayer ?? (activeTrack !== 'all' ? activeTrack : 'hardware');

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="top" className="hero container">
      <div className="hero-grid">
        {/* Left editorial column (Namish + Brandon inspired) */}
        <div className="hero-copy fade-up">
          <div className="eyebrow-row mono">
            <span className="eyebrow-chip">
              <MapPin size={12} /> {PROFILE.location}
            </span>
            <span className="eyebrow-sep">·</span>
            <span>GT COMPE ’28</span>
            <span className="eyebrow-sep">·</span>
            <span className="incoming-pill">
              <span className="pulse-dot" />
              {PROFILE.incomingBadge}
            </span>
          </div>

          <h1 className="hero-name serif">
            {PROFILE.name}
          </h1>

          <p className="hero-tagline serif-italic">
            {PROFILE.tagline}
          </p>

          <p className="hero-intro">
            {PROFILE.intro}
          </p>

          <div className="hero-cta-row">
            <button
              className="btn-primary mono"
              onClick={() => onNavigate('projects')}
            >
              Explore work <ArrowRight size={14} />
            </button>
            <button
              className="btn-secondary mono"
              onClick={() => onNavigate('resume')}
            >
              Resume Studio
            </button>
          </div>

          <div className="hero-links mono">
            <a href={`mailto:${PROFILE.contact.email}`} className="subtle-link">
              <Mail size={13} /> {PROFILE.contact.email}
            </a>
            <button
              onClick={handleCopyEmail}
              className="copy-inline-btn"
              title="Copy email"
              aria-label="Copy email address"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
            </button>
            <span className="eyebrow-sep">/</span>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="subtle-link"
            >
              <Linkedin size={13} /> LinkedIn
            </a>
          </div>
        </div>

        {/* Right interactive System Topology card (Brandon + Calvin inspired) */}
        <div className="topology-card fade-up delay-1" aria-label="Interactive engineering stack diagram">
          <div className="topology-chrome mono">
            <span>SHEET 01 / ARCH_MAP</span>
            <span className="topology-live">
              <span className="signal-dot" /> REV 2026.12
            </span>
          </div>

          <div className="topology-body">
            <div className="topology-spine" aria-hidden="true" />
            {TOPOLOGY_LAYERS.map((layer) => {
              const isActive = focusedLayer === layer.id;
              return (
                <button
                  key={layer.id}
                  className={`topology-node ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setHoveredLayer(layer.id)}
                  onMouseLeave={() => setHoveredLayer(null)}
                  onFocus={() => setHoveredLayer(layer.id)}
                  onClick={() => {
                    onSelectTrack(layer.id);
                    onNavigate(layer.targetSection);
                  }}
                >
                  <div className="node-left">
                    <span className="node-ref mono">{layer.node}</span>
                    <div className="node-text">
                      <span className="node-title">
                        <span className="node-code mono">{layer.code}</span>
                        {layer.label}
                      </span>
                      <span className="node-sub mono">{layer.sublabel}</span>
                    </div>
                  </div>
                  <ArrowRight size={14} className="node-arrow" />
                </button>
              );
            })}
          </div>

          <div className="topology-footer mono">
            <span className="topology-hint">
              {TOPOLOGY_LAYERS.find((l) => l.id === focusedLayer)?.highlights.join(' · ')}
            </span>
            <span className="topology-badge">CLICK TO FILTER</span>
          </div>
        </div>
      </div>

      {/* Crisp engineering KPI strip */}
      <div className="hero-stats fade-up delay-2">
        <div className="stat-cell">
          <span className="stat-val serif">3.8</span>
          <span className="stat-label mono">GT GPA · B.S. COMPE</span>
        </div>
        <div className="stat-cell">
          <span className="stat-val serif">2</span>
          <span className="stat-label mono">SECURITY &amp; HW LABS</span>
        </div>
        <div className="stat-cell">
          <span className="stat-val serif">150+</span>
          <span className="stat-label mono">POLICY METRICS PIPELINED</span>
        </div>
        <div className="stat-cell">
          <span className="stat-val serif">12/12</span>
          <span className="stat-label mono">SCAM RECALL · HACKGT 13</span>
        </div>
        <div className="stat-cell">
          <span className="stat-val serif">15+</span>
          <span className="stat-label mono">1ST-GEN STUDENTS MENTORED</span>
        </div>
      </div>
    </section>
  );
}
