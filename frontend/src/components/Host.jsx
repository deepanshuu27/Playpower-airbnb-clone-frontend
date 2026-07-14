/**
 * Host.jsx
 * ---------
 * "Meet your host":
 *   - Row 1: the host profile card + the co-hosts grid.
 *   - Row 2: the host's personal facts (left) and the host details block
 *     (response info, "Message host" button, payment-protection note) on the right.
 */
import { Star, VerifiedBadge, FactIcon, Shield } from "./Icons";
import "../styles/host.css";

export default function Host({ listing }) {
  const { host, coHosts } = listing;

  return (
    <section className="host section" id="host">
      <h2 className="section-title">Meet your host</h2>

      {/* Row 1: profile card + co-hosts */}
      <div className="host-layout">
        <div className="host-card">
          <div className="host-card-main">
            <div className="host-avatar">
              <img src={host.logo} alt={`${host.name} logo`} />
              {host.isVerified && (
                <span className="host-verified">
                  <VerifiedBadge size={26} />
                </span>
              )}
            </div>
            <div className="host-name">{host.name}</div>
            <div className="host-role">Host</div>
          </div>

          <div className="host-stats">
            <div className="host-stat">
              <span className="host-stat-value">{host.reviews.toLocaleString("en-IN")}</span>
              <span className="host-stat-label">Reviews</span>
            </div>
            <hr className="host-stat-divider" />
            <div className="host-stat">
              <span className="host-stat-value">
                {host.rating}
                <Star size={13} />
              </span>
              <span className="host-stat-label">Rating</span>
            </div>
            <hr className="host-stat-divider" />
            <div className="host-stat">
              <span className="host-stat-value">{host.yearsHosting}</span>
              <span className="host-stat-label">Years hosting</span>
            </div>
          </div>
        </div>

        <div className="cohosts">
          <h3 className="cohosts-title">Co-Hosts</h3>
          <ul className="cohosts-grid">
            {coHosts.map((co) => (
              <li className="cohost" key={co.name}>
                {co.avatar ? (
                  <img className="cohost-avatar" src={co.avatar} alt={co.name} />
                ) : (
                  <span
                    className="cohost-avatar cohost-avatar--letter"
                    style={{ background: co.avatarColor }}
                  >
                    {co.avatarLetter}
                  </span>
                )}
                <span className="cohost-name">{co.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Row 2: personal facts + host details */}
      <div className="host-layout host-layout--details">
        <ul className="host-facts">
          {host.facts.map((f) => (
            <li className="host-fact" key={f.text}>
              <FactIcon name={f.icon} size={24} />
              <span>{f.text}</span>
            </li>
          ))}
        </ul>

        <div className="host-details">
          <h3 className="host-details-title">Host details</h3>
          <p className="host-detail-line">Response rate: {host.responseRate}</p>
          <p className="host-detail-line">{host.responseTime}</p>
          <button className="host-message">Message host</button>
          <p className="host-protection">
            <Shield size={22} />
            <span>
              To help protect your payment, always use Airbnb to send money and
              communicate with hosts.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
