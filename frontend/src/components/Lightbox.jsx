/**
 * Lightbox.jsx
 * -------------
 * Single-photo viewer opened from any Photo Tour image. White background to
 * match the reference:
 *   - Top bar: a grid button (back to the gallery), the room name (centre),
 *     and an "n of total" counter + close button (right).
 *   - Prev/next circular arrows (disabled at the ends).
 *   - Keyboard: Left/Right navigate, Escape closes; clicking the backdrop closes.
 */
import { useEffect, useRef } from "react";
import { Close, CircleArrowLeft, CircleArrowRight, GridDots } from "./Icons";
import "../styles/lightbox.css";

export default function Lightbox({ images, index, onIndexChange, onClose }) {
  const closeBtnRef = useRef(null);
  const hasPrev = index > 0;
  const hasNext = index < images.length - 1;

  const goPrev = () => hasPrev && onIndexChange(index - 1);
  const goNext = () => hasNext && onIndexChange(index + 1);

  useEffect(() => {
    const trigger = document.activeElement;
    closeBtnRef.current?.focus();

    function onKey(e) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (trigger instanceof HTMLElement) trigger.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, images.length]);

  const photo = images[index];

  function onBackdrop(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer">
      <div className="lightbox-topbar">
        <button className="lightbox-icon-btn" onClick={onClose} aria-label="Back to all photos">
          <GridDots size={18} />
        </button>
        <span className="lightbox-title">{photo.category}</span>
        <div className="lightbox-right">
          <span className="lightbox-counter" aria-live="polite">
            {index + 1} of {images.length}
          </span>
          <button className="lightbox-icon-btn" ref={closeBtnRef} onClick={onClose} aria-label="Close photo viewer">
            <Close size={16} />
          </button>
        </div>
      </div>

      <div className="lightbox-stage" onClick={onBackdrop}>
        <button
          className="lightbox-arrow lightbox-arrow--prev"
          onClick={goPrev}
          disabled={!hasPrev}
          aria-label="Previous photo"
        >
          <CircleArrowLeft size={16} />
        </button>

        <img key={photo.src} src={photo.src} alt={photo.alt} className="lightbox-img" />

        <button
          className="lightbox-arrow lightbox-arrow--next"
          onClick={goNext}
          disabled={!hasNext}
          aria-label="Next photo"
        >
          <CircleArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
