import { X, ArrowLeft, ArrowRight, Lock, ExternalLink, Play } from 'lucide-react';
import { ProjectItem } from '../data/profile';
import {
  ConveyorFactoryDemo,
  FraudEngineDemo,
  WaddleWorksDemo,
} from './InteractiveDemos';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectDrawerProps) {
  if (!project) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-topbar mono">
          <div className="drawer-ref-group">
            <span>{project.context}</span>
            <span>·</span>
            <span>{project.date}</span>
          </div>
          <button
            className="drawer-close-btn mono"
            onClick={onClose}
            aria-label="Close project details"
          >
            ESC <X size={15} />
          </button>
        </div>

        <div className="drawer-content">
          <h2 className="drawer-title">{project.title}</h2>
          <p className="drawer-subtitle">{project.subtitle}</p>

          {/* Action links (Devpost / YouTube) */}
          {(project.devpostUrl || project.youtubeId) && (
            <div className="drawer-action-links">
              {project.devpostUrl && (
                <a
                  href={project.devpostUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ink"
                >
                  View on Devpost <ExternalLink size={13} />
                </a>
              )}
              {project.youtubeId && (
                <a
                  href={
                    project.youtubeIsShort
                      ? `https://www.youtube.com/shorts/${project.youtubeId}`
                      : `https://www.youtube.com/watch?v=${project.youtubeId}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  <Play size={13} /> Watch on YouTube
                </a>
              )}
            </div>
          )}

          {project.privateCoursework && (
            <div className="coursework-notice">
              <Lock size={13} />
              <span>
                Architecture &amp; visuals shown only — coursework code stays private per
                Georgia Tech Academic Honor Code.
              </span>
            </div>
          )}

          <div className="drawer-metrics">
            {project.metrics.map((m) => (
              <div key={m.label} className="drawer-metric-cell">
                <span className="drawer-metric-val">{m.value}</span>
                <span className="drawer-metric-lbl mono">{m.label}</span>
              </div>
            ))}
          </div>

          {/* Embedded Demo Video */}
          {project.youtubeId && (
            <div className="drawer-video-block">
              <span className="drawer-heading mono">DEMO VIDEO</span>
              <div
                className={`video-wrap ${project.youtubeIsShort ? 'video-short' : 'video-wide'}`}
              >
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}`}
                  title={`${project.title} demo video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {project.demoType === 'fraud' && <FraudEngineDemo />}
          {project.demoType === 'conveyor' && <ConveyorFactoryDemo />}
          {project.demoType === 'graph' && <WaddleWorksDemo />}

          <div className="drawer-block">
            <h3 className="drawer-heading mono">OVERVIEW</h3>
            <p>{project.overview}</p>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">PROBLEM</h3>
            <p>{project.problem}</p>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">HOW IT WORKS</h3>
            <ul className="drawer-list">
              {project.architecture.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">RESULT</h3>
            <ul className="drawer-list">
              {project.outcomes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">TOOLS</h3>
            <p className="mono tools-line">{project.stack.join(' · ')}</p>
          </div>
        </div>

        <div className="drawer-footer mono">
          <button className="drawer-nav-btn" onClick={onPrev}>
            <ArrowLeft size={13} /> Previous
          </button>
          <button className="drawer-nav-btn" onClick={onNext}>
            Next <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
