/**
 * LocationSection.jsx
 * --------------------
 * "Where you'll be" – a stylised map placeholder (the real page hides the exact
 * pin until after booking) plus the neighbourhood highlights blurb.
 */
import { ChevronRight, Home, Plus, Minus, SearchIcon } from "./Icons";
import "../styles/location.css";

export default function LocationSection({ listing }) {
  return (
    <section className="location section" id="location">
      <h2 className="section-title">Where you'll be</h2>

      <div className="location-map" role="img" aria-label="Approximate map of Candolim, India">
        {/* Decorative grid + regions, mimicking a zoomed-out map */}
        <div className="map-region map-region--water" />
        <div className="map-region map-region--land" />
        <div className="map-grid" />
        <div className="map-glow map-glow--1" aria-hidden="true" />
        <div className="map-glow map-glow--2" aria-hidden="true" />

        {/* Home marker at the (approximate) centre */}
        <div className="map-marker" aria-hidden="true">
          <Home size={18} />
        </div>

        {/* Map controls */}
        <button className="map-ctrl map-search" aria-label="Search this area">
          <SearchIcon size={16} />
        </button>
        <div className="map-zoom">
          <button className="map-ctrl" aria-label="Zoom in"><Plus size={16} /></button>
          <button className="map-ctrl" aria-label="Zoom out"><Minus size={16} /></button>
        </div>
      </div>

      <p className="location-caption">Exact location will be provided after booking.</p>

      <h3 className="location-subheading">Neighbourhood highlights</h3>
      <p className="location-text">{listing.neighbourhood.text}</p>
      <button className="location-more">
        <span>Show more</span>
        <ChevronRight size={14} />
      </button>
    </section>
  );
}
