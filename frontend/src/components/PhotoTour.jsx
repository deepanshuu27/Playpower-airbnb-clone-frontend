/**
 * PhotoTour.jsx
 * --------------
 * Full-screen photo gallery, opened from "Show all photos" or a hero image.
 *   - A sticky top bar with a back button, the "Photo tour" title, and actions.
 *   - A row of category thumbnails that jump to each room's section.
 *   - One section per room: the room name + tags on the left, its photos on the
 *     right. Clicking any photo opens the Lightbox.
 *
 * Accessibility: it's a modal dialog — Escape closes it, focus moves to the
 * close button on open and returns to the trigger on close, and Tab is trapped
 * inside the overlay.
 */
import { useEffect, useRef } from "react";
import { ArrowLeft, Share, Heart } from "./Icons";
import "../styles/photo-tour.css";

export default function PhotoTour({ listing, onClose, onOpenImage }) {
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);

  // Focus management + Escape + basic focus trap.
  useEffect(() => {
    const trigger = document.activeElement;
    closeBtnRef.current?.focus();

    function onKey(e) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "Tab") {
        const focusables = overlayRef.current.querySelectorAll(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (trigger instanceof HTMLElement) trigger.focus();
    };
  }, [onClose]);

  function jumpTo(index) {
    document
      .getElementById(`tour-section-${index}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="tour-overlay" ref={overlayRef} role="dialog" aria-modal="true" aria-label="Photo tour">
      <div className="tour-topbar">
        <button className="tour-icon-btn" ref={closeBtnRef} onClick={onClose} aria-label="Close photo tour">
          <ArrowLeft size={18} />
        </button>
        <span className="tour-title">Photo tour</span>
        <div className="tour-actions">
          <button className="tour-text-btn"><Share size={16} /><span>Share</span></button>
          <button className="tour-text-btn"><Heart size={16} /><span>Save</span></button>
        </div>
      </div>

      <div className="tour-scroll">
        <div className="tour-content">
          {/* Thumbnail navigation */}
          <nav className="tour-thumbs" aria-label="Jump to a room">
            {listing.photoTour.map((group, i) => (
              <button className="tour-thumb" key={group.category} onClick={() => jumpTo(i)}>
                <span className="tour-thumb-img">
                  <img src={group.images[0].src} alt="" />
                </span>
                <span className="tour-thumb-label">{group.category}</span>
              </button>
            ))}
          </nav>

          {/* Room sections */}
          {listing.photoTour.map((group, i) => (
            <section className="tour-section" id={`tour-section-${i}`} key={group.category}>
              <div className="tour-section-text">
                <h2 className="tour-section-title">{group.category}</h2>
                {group.tags.length > 0 && (
                  <p className="tour-section-tags">{group.tags.join(" · ")}</p>
                )}
              </div>
              <div
                className={`tour-photos tour-photos--${
                  group.images.length === 1 ? "single" : group.images.length === 2 ? "pair" : "many"
                }`}
              >
                {group.images.map((img) => (
                  <button
                    className="tour-photo"
                    key={img.src + img.alt}
                    onClick={() => onOpenImage(img)}
                    aria-label={`View photo: ${img.alt}`}
                  >
                    <img src={img.src} alt={img.alt} loading="lazy" />
                    <span className="tour-photo-overlay" />
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
