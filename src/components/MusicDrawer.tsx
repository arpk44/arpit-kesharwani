import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Disc3, ExternalLink, Music, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface MusicDrawerProps {
  open: boolean;
  onClose: () => void;
}

const TOP_SONGS_2026 = [
  { rank: '01', title: 'The Cure', artist: 'Olivia Rodrigo' },
  { rank: '02', title: "Don't Believe It", artist: 'John Summit' },
  { rank: '03', title: 'Hot in NY', artist: 'Malcolm Todd' },
];

export function MusicDrawer({ open, onClose }: MusicDrawerProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Arpit's Spotify playlist and 2026 music rotation"
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-topbar mono">
          <div className="drawer-ref-group">
            <Disc3 size={13} />
            <span>SPOTIFY · 2026 ROTATION</span>
          </div>
          <button
            className="drawer-close-btn mono"
            onClick={onClose}
            aria-label="Close music drawer"
          >
            ESC <X size={15} />
          </button>
        </div>

        <div className="drawer-content">
          <h2 className="drawer-title">On heavy rotation</h2>
          <p className="drawer-subtitle">
            Concerts, late-night rave sets, and learning transitions behind the decks.
          </p>

          <div className="drawer-action-links">
            <a
              href="https://open.spotify.com/playlist/5MvqJKMjFNKfRcNhvnGegD?si=3a67322d118e4c63"
              target="_blank"
              rel="noreferrer"
              className="btn-ink"
            >
              <Music size={13} /> Open in Spotify <ExternalLink size={12} />
            </a>
          </div>

          <div className="spotify-embed-wrap">
            <iframe
              title="Arpit's Spotify Playlist"
              src="https://open.spotify.com/embed/playlist/5MvqJKMjFNKfRcNhvnGegD?utm_source=generator&theme=0"
              width="100%"
              height="352"
              style={{ borderRadius: 12, border: 0 }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">TOP ARTISTS · 2026</h3>
            <div className="top-artists-grid">
              {PROFILE.favoriteArtists.map((artist, idx) => (
                <div key={artist} className="top-artist-card">
                  <span className="mono artist-rank">0{idx + 1}</span>
                  <strong>{artist}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">TOP SONGS · 2026</h3>
            <div className="songs-list">
              {TOP_SONGS_2026.map((song) => (
                <div key={song.title} className="song-row">
                  <span className="mono song-rank">{song.rank}</span>
                  <div className="song-meta">
                    <strong>{song.title}</strong>
                    <span>{song.artist}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
