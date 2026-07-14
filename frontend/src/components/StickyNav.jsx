/**
 * StickyNav.jsx
 * --------------
 * The compact bar that slides in at the top once you scroll past the gallery.
 * On the left are section tabs (Photos / Amenities / Reviews / Location) that
 * smooth-scroll to their sections and highlight the one in view. On the right is
 * a compact rating + Reserve button.
 */
import { Star } from "./Icons";
import { useScrollSpy, useScrolledPast } from "../hooks";
import "../styles/sticky-nav.css";

const TABS = [
  { id: "photos", label: "Photos" },
  { id: "amenities", label: "Amenities" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
];

export default function StickyNav({ listing }) {
  const visible = useScrolledPast(560);
  const active = useScrollSpy(TABS.map((t) => t.id));

  function goTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className={`sticky-nav ${visible ? "is-visible" : ""}`} aria-hidden={!visible}>
      <div className="sticky-nav-inner">
        <nav className="sticky-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`sticky-tab ${active === tab.id ? "is-active" : ""}`}
              onClick={() => goTo(tab.id)}
              tabIndex={visible ? 0 : -1}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="sticky-right">
          <div className="sticky-rating">
            <Star size={14} />
            <span className="sticky-rating-value">{listing.rating}</span>
            <span className="sticky-rating-dot">·</span>
            <span className="sticky-rating-reviews">{listing.reviewsCount} reviews</span>
          </div>
          <button className="sticky-reserve" tabIndex={visible ? 0 : -1}>
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
}
