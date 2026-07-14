/**
 * Calendar.jsx
 * -------------
 * A two-month date-range picker used in the availability section. It supports:
 *   - Clicking a start date, then an end date, to select a stay range.
 *   - Prev/next month navigation.
 *   - Greying out past dates (before "today").
 * The selected range is drawn with black endpoint circles and a light grey bar
 * between them, matching the reference.
 */
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "./Icons";
import "../styles/calendar.css";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Parse "10/18/2026" -> Date at local midnight.
function parseDate(str) {
  const [m, d, y] = str.split("/").map(Number);
  return new Date(y, m - 1, d);
}

// Compare two dates by day only.
function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

// Format a Date back to "M/D/YYYY".
function formatDate(date) {
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}

export default function Calendar({ value, onChange, today = new Date(2026, 6, 13) }) {
  const [start, setStart] = useState(value?.checkIn ? parseDate(value.checkIn) : null);
  const [end, setEnd] = useState(value?.checkOut ? parseDate(value.checkOut) : null);
  // The left month shown; the right month is this + 1.
  const [viewMonth, setViewMonth] = useState(new Date(2026, 9, 1)); // October 2026

  function handlePick(date) {
    if (!start || (start && end)) {
      // Start a new range
      setStart(date);
      setEnd(null);
    } else if (date < start) {
      setStart(date);
    } else {
      // Range complete – report it to the parent so the price updates.
      setEnd(date);
      onChange?.(formatDate(start), formatDate(date));
    }
  }

  function clear() {
    setStart(null);
    setEnd(null);
  }

  const canGoBack = viewMonth > new Date(today.getFullYear(), today.getMonth(), 1);

  return (
    <div className="calendar">
      <div className="calendar-nav">
        <button
          className="calendar-arrow"
          onClick={() => canGoBack && setViewMonth(addMonths(viewMonth, -1))}
          disabled={!canGoBack}
          aria-label="Previous month"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          className="calendar-arrow calendar-arrow--right"
          onClick={() => setViewMonth(addMonths(viewMonth, 1))}
          aria-label="Next month"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="calendar-months">
        <Month
          month={viewMonth}
          today={today}
          start={start}
          end={end}
          onPick={handlePick}
        />
        <Month
          month={addMonths(viewMonth, 1)}
          today={today}
          start={start}
          end={end}
          onPick={handlePick}
        />
      </div>

      <div className="calendar-footer">
        <button className="calendar-clear" onClick={clear}>
          Clear dates
        </button>
      </div>
    </div>
  );
}

function addMonths(date, n) {
  return new Date(date.getFullYear(), date.getMonth() + n, 1);
}

function Month({ month, today, start, end, onPick }) {
  const year = month.getFullYear();
  const m = month.getMonth();
  const firstWeekday = new Date(year, m, 1).getDay();
  const daysInMonth = new Date(year, m + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, m, d));

  return (
    <div className="month">
      <div className="month-title">{MONTHS[m]} {year}</div>
      <div className="month-weekdays">
        {WEEKDAYS.map((w, i) => (
          <span key={i}>{w[0]}</span>
        ))}
      </div>
      <div className="month-grid">
        {cells.map((date, i) => {
          if (!date) return <span key={i} className="day day--empty" />;

          const isPast = date < today && !sameDay(date, today);
          const isStart = start && sameDay(date, start);
          const isEnd = end && sameDay(date, end);
          const inRange = start && end && date > start && date < end;

          const classes = ["day"];
          if (isPast) classes.push("day--disabled");
          if (isStart) classes.push("day--start");
          if (isEnd) classes.push("day--end");
          if (inRange) classes.push("day--in-range");

          return (
            <button
              key={i}
              className={classes.join(" ")}
              disabled={isPast}
              onClick={() => onPick(date)}
              aria-label={`${MONTHS[m]} ${date.getDate()}, ${year}`}
              aria-pressed={isStart || isEnd}
            >
              <span className="day-num">{date.getDate()}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
