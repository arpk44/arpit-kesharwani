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
      aria-label="Explore Arpit's music, playlist, and concerts"
    >
      <div className="music-top">
        <div className="vinyl-disc is-spinning">
          <div className="vinyl-center">
            <Play size={10} />
          </div>
        </div>

        <div className="music-head">
          <span className="life-kicker mono">
            <Disc3 size={12} /> MUSIC · CONCERTS · DJING
          </span>
          <h3 className="life-card-title">On heavy rotation</h3>
        </div>

        <span className="card-open-arrow">
          <ArrowUpRight size={16} />
        </span>
      </div>

      <div className="artist-row">
        {PROFILE.favoriteArtists.map((artist) => (
          <span key={artist.name} className="artist-pill">
            <img src={artist.image} alt={artist.name} className="artist-avatar" />
            {artist.name}
          </span>
        ))}
      </div>

      <p className="life-card-note">
        I love listening to music, going to different concerts, and I am currently learning to
        DJ. Click here to explore.
      </p>
    </button>
  );
}
