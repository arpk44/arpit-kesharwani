import { Camera } from 'lucide-react';
import { PHOTO_SLOTS } from '../data/photos';

export function PhotoCollage() {
  return (
    <div className="collage-wrap">
      <div className="collage-grid">
        {PHOTO_SLOTS.map((slot) => (
          <figure
            key={slot.id}
            className={`polaroid polaroid-${slot.aspect} accent-${slot.accent}`}
            style={{ transform: `rotate(${slot.rotation}deg)` }}
          >
            <div className="polaroid-frame">
              {slot.src ? (
                <img
                  src={
                    slot.src.startsWith('http')
                      ? slot.src
                      : `${import.meta.env.BASE_URL}${slot.src.replace(/^\/+/, '')}`
                  }
                  alt={slot.caption}
                  className="polaroid-img"
                  loading="lazy"
                />
              ) : (
                <div className="polaroid-placeholder">
                  <div className="ph-crosshair" aria-hidden="true" />
                  <Camera size={18} className="ph-icon" />
                  <span className="ph-meta mono">{slot.meta}</span>
                  <span className="ph-prompt">{slot.prompt}</span>
                  <span className="ph-file mono">public/photos/{slot.filename}</span>
                </div>
              )}
            </div>
            <figcaption className="polaroid-caption">
              <span>{slot.caption}</span>
              <span className="mono">{slot.src ? 'LIVE' : 'SLOT'}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="collage-hint mono">
        Photos ready to drop in — add files to <code>public/photos/</code> and uncomment{' '}
        <code>src</code> in <code>src/data/photos.ts</code>.
      </p>
    </div>
  );
}
