/**
 * Amenities.jsx
 * --------------
 * "What this place offers" – a two-column list of amenities. Items that aren't
 * available (e.g. "Carbon monoxide alarm") are rendered struck-through and
 * greyed, matching the reference. A "Show all N amenities" button sits below.
 */
import { useState } from "react";
import { AmenityIcon } from "./Icons";
import AmenitiesModal from "./AmenitiesModal";
import "../styles/amenities.css";

export default function Amenities({ amenities, total, groups }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="amenities" id="amenities">
      <h2 className="section-title">What this place offers</h2>

      <ul className="amenities-grid">
        {amenities.map((item) => (
          <li
            key={item.name}
            className={`amenity ${item.available ? "" : "amenity--unavailable"}`}
          >
            <AmenityIcon name={item.icon} size={24} />
            <span>{item.name}</span>
          </li>
        ))}
      </ul>

      <button className="btn-outline amenities-show-all" onClick={() => setShowAll(true)}>
        Show all {total} amenities
      </button>

      {showAll && <AmenitiesModal groups={groups} onClose={() => setShowAll(false)} />}
    </section>
  );
}
