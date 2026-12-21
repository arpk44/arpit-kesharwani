import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { PHOTO_SLOTS, PhotoSlot } from '../data/photos';

function resolvePhotoUrl(src: string) {
  if (src.startsWith('http')) return src;
  return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, '')}`;
}

export function PhotoCollage() {
  const [activePhoto, setActivePhoto] = useState<PhotoSlot | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhoto]);

  return (
    <>
      <div className="polaroid-strip" aria-label="Photos of Arpit">
        {PHOTO_SLOTS.map((slot) => (
          <button
            key={slot.id}
            type="button"
            className={`polaroid polaroid-${slot.aspect}`}
            style={{ transform: `rotate(${slot.rotation}deg)` }}
            onClick={() => setActivePhoto(slot)}
            aria-label={`View photo: ${slot.caption}`}
          >
            <div className="polaroid-frame">
              <img
                src={resolvePhotoUrl(slot.src)}
                alt={`${slot.caption} — ${slot.subcaption}`}
                className="polaroid-img"
                style={{ objectPosition: slot.objectPosition ?? 'center center' }}
              />
            </div>
            <div className="polaroid-caption">
              <span className="pc-cap-main">{slot.caption}</span>
              <span className="pc-cap-sub mono">{slot.subcaption}</span>
            </div>
          </button>
        ))}
      </div>

      {activePhoto &&
        createPortal(
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            onClick={() => setActivePhoto(null)}
          >
            <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
              <button
                className="lightbox-close"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
              >
                <X size={18} />
              </button>
              <img
                src={resolvePhotoUrl(activePhoto.src)}
                alt={activePhoto.caption}
                className="lightbox-img"
              />
              <div className="lightbox-caption">
                <strong>{activePhoto.caption}</strong>
                <span className="mono">{activePhoto.subcaption}</span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
