/**
 * Gallery.jsx
 * ------------
 * The hero photo grid: one large image on the left and a 2x2 grid on the right.
 * Clicking any image, or the "Show all photos" button, opens the Photo Tour.
 * The whole grid has rounded outer corners like the reference.
 */
import { Grid } from "./Icons";
import "../styles/gallery.css";

export default function Gallery({ photos, onOpenTour }) {
  // Use the first 5 photos for the hero layout.
  const hero = photos.slice(0, 5);

  return (
    <section className="gallery" id="photos" aria-label="Photos of this place">
      <div className="gallery-grid">
        {hero.map((photo, i) => (
          <button
            key={photo.src}
            className={`gallery-cell gallery-cell--${i}`}
            onClick={onOpenTour}
            aria-label={`Open all photos – ${photo.alt}`}
          >
            <img src={photo.src} alt={photo.alt} loading={i === 0 ? "eager" : "lazy"} />
            <span className="gallery-overlay" />
          </button>
        ))}
      </div>

      <button className="gallery-show-all" onClick={onOpenTour}>
        <Grid size={15} />
        <span>Show all photos</span>
      </button>
    </section>
  );
}
