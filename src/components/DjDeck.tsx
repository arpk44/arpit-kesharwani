import { ArrowUpRight, Disc3, Play } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface DjDeckProps {
  onOpenMusic: () => void;
}

export function DjDeck({ onOpenMusic }: DjDeckProps) {
  return (
    <button
      type="button"
      className="life-card life-music life-clickable"
      onClick={onOpenMusic}
      aria-label="Open Spotify playlist and 2026 top songs"
    >
      <div className="music-top">
        <div className="vinyl-disc is-spinning">
          <div className="vinyl-center">
            <Play size={10} />
          </div>
        </div>

        <div className="music-head">
          <span className="life-kicker mono">
            <Disc3 size={12} /> SPOTIFY · LEARNING TO DJ
          </span>
          <h3 className="life-card-title">On heavy rotation</h3>
        </div>

        <span className="card-open-arrow">
          <ArrowUpRight size={16} />
        </span>
      </div>

      <div className="artist-row">
        {PROFILE.favoriteArtists.map((artist) => (
          <span key={artist} className="artist-pill">
            {artist}
          </span>
        ))}
      </div>

      <p className="life-card-note">
        Click to play my Spotify playlist &amp; see my top 3 songs of 2026 — concerts,
        late-night sets, and mixing pop hooks with house energy.
      </p>
    </button>
  );
}
