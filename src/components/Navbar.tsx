import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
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
    <header className="navbar">
      <div className="navbar-inner container">
        <button
          className="brand-btn"
          onClick={() => onNavigate('top')}
          aria-label="Scroll to top"
        >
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
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
            aria-label="Toggle color theme"
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>
      </div>
    </header>
  );
}
