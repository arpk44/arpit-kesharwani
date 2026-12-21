import { X, ArrowLeft, ArrowRight, Lock } from 'lucide-react';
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
      aria-label={`${project.title} case study`}
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-topbar mono">
          <div className="drawer-ref-group">
            <span className="node-ref">{project.refDes}</span>
            <span>{project.context.toUpperCase()}</span>
            <span>·</span>
            <span>{project.date.toUpperCase()}</span>
          </div>
          <button
            className="drawer-close-btn mono"
            onClick={onClose}
            aria-label="Close case study"
          >
            ESC <X size={15} />
          </button>
        </div>

        <div className="drawer-content">
          <h2 className="drawer-title serif">{project.title}</h2>
          <p className="drawer-subtitle">{project.subtitle}</p>

          {project.privateCoursework && (
            <div className="coursework-notice mono">
              <Lock size={12} />
              <span>
                Architecture &amp; concepts showcased only — coursework source code stays
                private per Georgia Tech Academic Honor Code.
              </span>
            </div>
          )}

          {/* Metrics strip */}
          <div className="drawer-metrics">
            {project.metrics.map((m) => (
              <div key={m.label} className="drawer-metric-cell">
                <span className="drawer-metric-val mono">{m.value}</span>
                <span className="drawer-metric-lbl mono">{m.label}</span>
              </div>
            ))}
          </div>

          {/* Interactive visual simulation */}
          {project.demoType === 'fraud' && <FraudEngineDemo />}
          {project.demoType === 'conveyor' && <ConveyorFactoryDemo />}
          {project.demoType === 'graph' && <WaddleWorksDemo />}

          <div className="drawer-block">
            <h3 className="drawer-heading mono">01 — OVERVIEW</h3>
            <p>{project.overview}</p>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">02 — THE PROBLEM</h3>
            <p>{project.problem}</p>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">03 — ARCHITECTURE &amp; EXECUTION</h3>
            <ul className="drawer-list">
              {project.architecture.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">04 — OUTCOMES</h3>
            <ul className="drawer-list">
              {project.outcomes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">05 — STACK</h3>
            <div className="tag-row">
              {project.stack.map((t) => (
                <span key={t} className="tag mono">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="drawer-footer mono">
          <button className="drawer-nav-btn" onClick={onPrev}>
            <ArrowLeft size={13} /> PREVIOUS NODE
          </button>
          <button className="drawer-nav-btn" onClick={onNext}>
            NEXT NODE <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
