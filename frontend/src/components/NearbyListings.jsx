/**
 * NearbyListings.jsx
 * -------------------
 * "More stays nearby" — a horizontal carousel of other listing cards shown at
 * the bottom of the page. Prev/next arrows scroll one page at a time, and a
 * "page / total" indicator updates as you scroll.
 */
import { useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "./Icons";
import "../styles/nearby.css";

export default function NearbyListings({ listings }) {
  const trackRef = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  // Recalculate how many "pages" the track holds, and which one is in view.
  function update() {
    const el = trackRef.current;
    if (!el) return;
    // Round up: any overflow beyond one screen means an extra page.
    const total = Math.max(1, Math.ceil((el.scrollWidth - 2) / el.clientWidth));
    setPages(total);
    // Map the scroll position (0..max) onto a page index, so the last page
    // registers even when it scrolls less than a full screen.
    const maxScroll = el.scrollWidth - el.clientWidth;
    const idx = maxScroll > 4 ? Math.round((el.scrollLeft / maxScroll) * (total - 1)) : 0;
    setPage(Math.min(total - 1, Math.max(0, idx)));
  }

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [listings]);

  function scrollByPage(dir) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  }

  return (
    <section className="nearby section" aria-label="More stays nearby">
      <div className="nearby-head">
        <h2 className="section-title nearby-title">More stays nearby</h2>
        <div className="nearby-controls">
          <span className="nearby-pager">{page + 1} / {pages}</span>
          <button
            className="nearby-arrow"
            onClick={() => scrollByPage(-1)}
            disabled={page === 0}
            aria-label="Previous listings"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className="nearby-arrow"
            onClick={() => scrollByPage(1)}
            disabled={page >= pages - 1}
            aria-label="More listings"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="nearby-track" ref={trackRef} onScroll={update}>
        {listings.map((item) => (
          <div className="nearby-card" key={item.title}>
            <div className="nearby-card-img">
              <img src={item.src} alt={item.title} loading="lazy" />
            </div>
            <h3 className="nearby-card-title">{item.title}</h3>
            <div className="nearby-card-meta">
              <span className="nearby-card-price">₹{item.price.toLocaleString("en-IN")}</span>
              <span className="nearby-card-rating">
                <Star size={12} />
                {item.rating}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
