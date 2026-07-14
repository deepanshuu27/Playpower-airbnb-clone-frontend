/**
 * Sleep.jsx
 * ----------
 * "Where you'll sleep" – a row of cards, one per sleeping area, each with a
 * photo, the room name and the bed detail.
 */
import "../styles/sleep.css";

export default function Sleep({ sleep }) {
  return (
    <section className="sleep">
      <h2 className="section-title">Where you'll sleep</h2>
      <div className="sleep-grid">
        {sleep.map((room) => (
          <div className="sleep-card" key={room.name}>
            <div className="sleep-card-img">
              <img src={room.src} alt={room.name} loading="lazy" />
            </div>
            <h3 className="sleep-card-name">{room.name}</h3>
            <p className="sleep-card-detail">{room.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
