/**
 * Reviews.jsx
 * ------------
 * The full-width reviews section:
 *   - The big "Guest favourite" rating with laurel wreaths.
 *   - A breakdown row: overall distribution bars + per-category scores.
 *   - A grid of individual guest review cards.
 */
import { Laurel, Star, CategoryIcon } from "./Icons";
import "../styles/reviews.css";

export default function Reviews({ listing }) {
  const { ratingSummary, reviews, reviewsCount, isGuestFavourite, reviewTopics } = listing;

  return (
    <section className="reviews section" id="reviews">
      {isGuestFavourite && (
        <div className="guest-fav">
          <div className="guest-fav-score">
            <Laurel side="left" size={112} />
            <span className="guest-fav-number">{ratingSummary.overall}</span>
            <Laurel side="right" size={112} />
          </div>
          <h2 className="guest-fav-title">Guest favourite</h2>
          <p className="guest-fav-subtitle">
            This home is a guest favourite based on ratings,<br />reviews and reliability
          </p>
          <a className="guest-fav-link" href="/">How reviews work</a>
        </div>
      )}

      {/* Breakdown: overall distribution + category scores */}
      <div className="rating-breakdown">
        <div className="breakdown-overall">
          <span className="breakdown-heading">Overall rating</span>
          <div className="breakdown-bars">
            {ratingSummary.distribution.map((row) => (
              <div className="breakdown-bar-row" key={row.stars}>
                <span className="breakdown-bar-label">{row.stars}</span>
                <span className="breakdown-bar-track">
                  <span
                    className="breakdown-bar-fill"
                    style={{ width: `${Math.max(row.value * 100, 1)}%` }}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>

        {ratingSummary.categories.map((cat, i) => (
          <div className="breakdown-cat" key={cat.name}>
            <span className="breakdown-cat-name">{cat.name}</span>
            <span className="breakdown-cat-value">{cat.value.toFixed(1)}</span>
            <CategoryIcon name={cat.icon} size={30} />
          </div>
        ))}
      </div>

      {/* Topic chips: how many reviews mention each topic */}
      {reviewTopics && (
        <div className="review-topics" role="list" aria-label="What guests mention">
          {reviewTopics.map((t) => (
            <div className="review-topic" role="listitem" key={t.name}>
              <span className="review-topic-emoji" aria-hidden="true">{t.emoji}</span>
              <span className="review-topic-name">{t.name}</span>
              <span className="review-topic-count">{t.count}</span>
            </div>
          ))}
        </div>
      )}

      {/* Individual reviews */}
      <div className="review-grid">
        {reviews.map((r) => (
          <article className="review-card" key={r.name}>
            <header className="review-head">
              {r.avatar ? (
                <img className="review-avatar review-avatar--photo" src={r.avatar} alt={r.name} />
              ) : (
                <span
                  className="review-avatar review-avatar--letter"
                  style={{ background: r.avatarColor }}
                  aria-hidden="true"
                >
                  {r.avatarLetter}
                </span>
              )}
              <div>
                <div className="review-name">{r.name}</div>
                <div className="review-meta">{r.timeOnAirbnb}</div>
              </div>
            </header>
            <div className="review-rating">
              <span className="review-stars" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} />
                ))}
              </span>
              <span className="review-dot">·</span>
              <span className="review-date">{r.date}</span>
            </div>
            <p className="review-text">{r.text}</p>
          </article>
        ))}
      </div>

      <button className="btn-outline reviews-show-all">
        Show all {reviewsCount} reviews
      </button>
    </section>
  );
}
