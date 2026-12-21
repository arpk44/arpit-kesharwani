import { Moon, Sun, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'work' },
  { id: 'leadership', label: 'leadership' },
  { id: 'about', label: 'about' },
  { id: 'resume', label: 'resume' },
  { id: 'contact', label: 'contact' },
];

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onNavigate,
}: NavbarProps) {
  return (
    <header className="navbar no-print">
      <div className="navbar-inner container">
        <button
          className="brand-btn"
          onClick={() => onNavigate('top')}
          aria-label="Scroll to top"
        >
          <span className="chip-mark" aria-hidden="true">
            {PROFILE.monogram}
          </span>
          <span className="brand-handle mono">{PROFILE.handle}</span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                className={`nav-link mono ${isActive ? 'is-active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <span className="nav-dot" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-toggle mono"
            onClick={onToggleTheme}
            title={
              theme === 'dark'
                ? 'Switch to Vellum drafting mode'
                : 'Switch to Obsidian console mode'
            }
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            <span className="toggle-label">
              {theme === 'dark' ? 'VELLUM' : 'CONSOLE'}
            </span>
          </button>

          <button
            className="nav-resume-btn mono"
            onClick={() => onNavigate('resume')}
          >
            CV <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </header>
  );
}
