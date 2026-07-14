/**
 * Availability.jsx
 * -----------------
 * Wraps the calendar with its heading ("5 nights in Candolim") and the selected
 * date-range subtitle. The heading and price update as the user picks dates,
 * because the selected range is shared state (owned by App).
 */
import Calendar from "./Calendar";
import { nightsBetween, prettyDate } from "../dates";
import "../styles/availability.css";

export default function Availability({ listing, dates, onDatesChange }) {
  const city = listing.location.split(",")[0];
  const nights = nightsBetween(dates.checkIn, dates.checkOut);

  return (
    <section className="availability">
      <h2 className="section-title availability-title">
        {nights} nights in {city}
      </h2>
      <p className="availability-subtitle">
        {prettyDate(dates.checkIn)} – {prettyDate(dates.checkOut)}
      </p>
      <Calendar
        value={dates}
        onChange={(checkIn, checkOut) => onDatesChange({ checkIn, checkOut })}
      />
    </section>
  );
}
