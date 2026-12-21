import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { PHOTO_SLOTS, PhotoSlot } from '../data/photos';

export function resolvePhotoUrl(src: string) {
  if (src.startsWith('http')) return src;
  return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, '')}`;
}

interface PhotoCollageProps {
  onOpenPhoto: (slot: PhotoSlot) => void;
}

export function PhotoCollage({ onOpenPhoto }: PhotoCollageProps) {
  return (
    <div className="polaroid-strip" aria-label="Photos of Arpit">
      {PHOTO_SLOTS.map((slot) => (
        <button
          key={slot.id}
          type="button"
          className={`polaroid polaroid-${slot.aspect}`}
          style={{ transform: `rotate(${slot.rotation}deg)` }}
          onClick={() => onOpenPhoto(slot)}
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
  );
}

export function PhotoLightbox({
  photo,
  onClose,
}: {
  photo: PhotoSlot | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, onClose]);

  if (!photo) return null;

  return createPortal(
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={onClose}
    >
      <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close photo preview"
        >
          <X size={18} />
        </button>
        <img
          src={resolvePhotoUrl(photo.src)}
          alt={photo.caption}
          className="lightbox-img"
        />
        <div className="lightbox-caption">
          <strong>{photo.caption}</strong>
          <span className="mono">{photo.subcaption}</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
