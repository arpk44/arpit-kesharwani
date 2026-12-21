import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Disc3, ExternalLink, Music, Pause, Play, Sparkles, Ticket, Volume2, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface MusicDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MusicDrawer({ open, onClose }: MusicDrawerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingTitle, setPlayingTitle] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      audioRef.current?.pause();
      setPlayingTitle(null);
      return;
    }

    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    // Auto-play the #1 track preview immediately when the user clicks to open the pop-up
    const firstSong = PROFILE.topSongs2026[0];
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = 0.55;
      audioRef.current.addEventListener('ended', () => setPlayingTitle(null));
    }
    audioRef.current.src = firstSong.previewUrl;
    audioRef.current
      .play()
      .then(() => setPlayingTitle(firstSong.title))
      .catch(() => setPlayingTitle(null));

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleSong = (title: string, previewUrl: string) => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = 0.55;
      audioRef.current.addEventListener('ended', () => setPlayingTitle(null));
    }
    if (playingTitle === title) {
      audioRef.current.pause();
      setPlayingTitle(null);
    } else {
      audioRef.current.src = previewUrl;
      audioRef.current
        .play()
        .then(() => setPlayingTitle(title))
        .catch(() => setPlayingTitle(null));
    }
  };

  if (!open) return null;

  return createPortal(
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Arpit's Spotify playlist, 2026 rotation, and concerts"
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-topbar mono">
          <div className="drawer-ref-group">
            <Disc3 size={13} />
            <span>
              SPOTIFY · {playingTitle ? `PLAYING "${playingTitle.toUpperCase()}"` : '2026 ROTATION'}
            </span>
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
            I love listening to music, going to different concerts, and I’m currently learning to
            DJ.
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
            {playingTitle && (
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  audioRef.current?.pause();
                  setPlayingTitle(null);
                }}
              >
                <Volume2 size={13} /> Pause preview
              </button>
            )}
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
                <div key={artist.name} className="top-artist-card">
                  <div className="top-artist-head">
                    <img src={artist.image} alt={artist.name} className="artist-avatar-lg" />
                    <span className="mono artist-rank">0{idx + 1}</span>
                  </div>
                  <strong>{artist.name}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">TOP SONGS · 2026 (TAP TO LISTEN)</h3>
            <div className="songs-list">
              {PROFILE.topSongs2026.map((song) => {
                const isPlaying = playingTitle === song.title;
                return (
                  <div key={song.title} className={`song-row ${isPlaying ? 'is-playing' : ''}`}>
                    <button
                      type="button"
                      className="song-play-btn"
                      onClick={() => toggleSong(song.title, song.previewUrl)}
                      aria-label={isPlaying ? `Pause ${song.title}` : `Play ${song.title} preview`}
                    >
                      {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                    </button>
                    <img src={song.cover} alt={song.title} className="song-cover" />
                    <div className="song-meta">
                      <strong>{song.title}</strong>
                      <span>{song.artist}</span>
                    </div>
                    <a
                      href={song.spotifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="song-spotify-link mono"
                      title="Open on Spotify"
                    >
                      Spotify <ExternalLink size={11} />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="drawer-block">
            <h3 className="drawer-heading mono">CONCERTS</h3>
            <div className="concerts-box">
              <div className="concert-group">
                <span className="cg-label mono">
                  <Ticket size={11} /> SEEN LIVE
                </span>
                <div className="concert-pills">
                  {PROFILE.concertsSeen.map((c) => (
                    <span key={c} className="concert-pill">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="concert-group">
                <span className="cg-label mono">
                  <Sparkles size={11} /> NEXT ON THE LIST
                </span>
                <div className="concert-pills">
                  {PROFILE.concertsNext.map((c) => (
                    <span key={c} className="concert-pill is-next">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
