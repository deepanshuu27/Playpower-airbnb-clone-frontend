/**
 * Overview.jsx
 * -------------
 * The summary block under the gallery: property type + capacity, the
 * "Guest favourite" summary card, the "Hosted by" row, and the highlight rows.
 */
import { Laurel, Star, HighlightIcon } from "./Icons";
import "../styles/overview.css";

export default function Overview({ listing }) {
  const { capacity, host } = listing;

  const parts = [
    `${capacity.guests} guests`,
    `${capacity.bedrooms} bedroom`,
    `${capacity.beds} bed`,
    `${capacity.bathrooms} bathroom`,
  ];

  return (
    <section className="overview">
      <h2 className="overview-heading">
        {listing.propertyType} in {listing.location}
      </h2>
      <p className="overview-capacity">{parts.join(" · ")}</p>

      {/* Guest favourite summary card */}
      {listing.isGuestFavourite && (
        <div className="gf-card">
          <div className="gf-card-badge">
            <Laurel side="left" size={44} />
            <span className="gf-card-badge-text">Guest<br />favourite</span>
            <Laurel side="right" size={44} />
          </div>
          <p className="gf-card-text">{listing.guestFavouriteText}</p>
          <div className="gf-card-stats">
            <div className="gf-card-rating">
              <span className="gf-card-rating-value">{listing.rating}</span>
              <span className="gf-card-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} />
                ))}
              </span>
            </div>
            <span className="gf-card-divider" />
            <button
              className="gf-card-reviews"
              type="button"
              onClick={() =>
                document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span className="gf-card-reviews-value">{listing.reviewsCount}</span>
              <span className="gf-card-reviews-label">Reviews</span>
            </button>
          </div>
        </div>
      )}

      {/* Hosted by row */}
      <div className="overview-host">
        <img className="overview-host-avatar" src={host.logo} alt={`${host.name} logo`} />
        <div>
          <div className="overview-host-name">Hosted by {host.name}</div>
          <div className="overview-host-meta">{host.yearsHosting} years hosting</div>
        </div>
      </div>

      <hr className="divider overview-divider" />

      {/* Highlights */}
      <ul className="overview-highlights">
        {listing.highlights.map((h) => (
          <li className="highlight" key={h.title}>
            <HighlightIcon name={h.icon} size={30} />
            <div>
              <div className="highlight-title">{h.title}</div>
              <div className="highlight-text">{h.text}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
