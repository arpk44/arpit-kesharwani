import { Moon, Sun, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'life', label: 'Life' },
  { id: 'resume', label: 'Resume' },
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
          <span className="brand-mark">{PROFILE.monogram}</span>
          <span className="brand-name">{PROFILE.name}</span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-toggle"
            onClick={onToggleTheme}
            title={theme === 'light' ? 'Switch to Dark mode' : 'Switch to Light mode'}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <button
            className="nav-cta"
            onClick={() => onNavigate('contact')}
          >
            Say hi <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </header>
  );
}
