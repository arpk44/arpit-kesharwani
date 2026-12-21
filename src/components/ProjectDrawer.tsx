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

          {project.privateCoursework && (
            <div className="coursework-notice">
              <Lock size={13} />
              <span>
                Architecture &amp; concepts shown only — coursework code stays private per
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
