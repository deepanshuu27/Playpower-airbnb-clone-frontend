/**
 * BookingColumn.jsx
 * ------------------
 * The sticky right-hand column: a promo "Get 10% off" card, the price/booking
 * card (dates + guests + Reserve), and the "Report this listing" link.
 */
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Flag } from "./Icons";
import { fetchQuote, createReservation } from "../api";
import { nightsBetween } from "../dates";
import "../styles/booking.css";

// Green discount tag icon for the promo card.
function TagIcon() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <path
        d="M4 15V6a2 2 0 0 1 2-2h9l13 13-11 11L4 15z"
        fill="#008a05"
      />
      <circle cx="10.5" cy="10.5" r="2.2" fill="#fff" />
    </svg>
  );
}

export default function BookingColumn({ listing, dates }) {
  const { booking, offer } = listing;

  // Price + nights come from the backend pricing engine for the selected dates,
  // and recompute whenever the dates change. Falls back to local calculation if
  // the API is offline. Display stays identical either way.
  const [quote, setQuote] = useState(null);
  const [guests, setGuests] = useState(booking.guests);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [promo, setPromo] = useState(null); // applied promo code
  const [reserving, setReserving] = useState(false);
  const [reservation, setReservation] = useState(null);
  const [error, setError] = useState(null);
  const guestsRef = useRef(null);

  useEffect(() => {
    setReservation(null);
    setError(null);
    fetchQuote({
      checkIn: dates.checkIn,
      checkOut: dates.checkOut,
      guests,
      promo,
    }).then(setQuote);
  }, [dates.checkIn, dates.checkOut, guests, promo]);

  const promoApplied = quote?.promoApplied;

  // Close the guests dropdown when clicking outside it.
  useEffect(() => {
    if (!guestsOpen) return;
    function onClick(e) {
      if (guestsRef.current && !guestsRef.current.contains(e.target)) setGuestsOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [guestsOpen]);

  const nights = quote?.nights ?? nightsBetween(dates.checkIn, dates.checkOut);
  const total = quote?.total ?? booking.nightlyRate * nights + booking.cleaningFee + booking.serviceFee;

  async function handleReserve() {
    setReserving(true);
    setError(null);
    const result = await createReservation({
      listingId: listing.id,
      checkIn: dates.checkIn,
      checkOut: dates.checkOut,
      guests,
    });
    setReserving(false);
    if (result.ok) setReservation(result.data);
    else setError(result.error);
  }

  const price = `${booking.currency}${total.toLocaleString("en-IN")}`;

  return (
    <aside className="booking-col">
      <div className="booking-sticky">
        {/* Promo / offer card */}
        <div className="offer-card">
          <TagIcon />
          <div className="offer-text">
            <span className="offer-title">{promoApplied ? "Promo applied to your total." : offer.text}</span>
            <button className="offer-link" type="button">{offer.linkText}</button>
          </div>
          <button
            className="offer-claim"
            onClick={() => setPromo(promoApplied ? null : offer.promoCode)}
          >
            {promoApplied ? "Applied ✓" : offer.action}
          </button>
        </div>

        {/* Price / booking card */}
        <div className="booking-card">
          <div className="booking-price">
            <span className="booking-price-amount">{price}</span>
            <span className="booking-price-nights"> for {nights} nights</span>
          </div>

          <div className="booking-fields">
            <div className="booking-dates">
              <div className="booking-field">
                <span className="booking-field-label">CHECK-IN</span>
                <span className="booking-field-value">{dates.checkIn}</span>
              </div>
              <div className="booking-field booking-field--right">
                <span className="booking-field-label">CHECKOUT</span>
                <span className="booking-field-value">{dates.checkOut}</span>
              </div>
            </div>
            <div className="booking-guests-wrap" ref={guestsRef}>
              <button
                className="booking-field booking-guests"
                onClick={() => setGuestsOpen((v) => !v)}
                aria-expanded={guestsOpen}
              >
                <span className="booking-field-label">GUESTS</span>
                <span className="booking-field-value">
                  {guests} {guests === 1 ? "guest" : "guests"}
                </span>
                <ChevronDown size={18} className={`booking-guests-chevron ${guestsOpen ? "is-open" : ""}`} />
              </button>

              {guestsOpen && (
                <div className="guests-dropdown" role="dialog" aria-label="Guests">
                  <div className="guests-row">
                    <div>
                      <div className="guests-row-title">Guests</div>
                      <div className="guests-row-note">Max {booking.maxGuests}</div>
                    </div>
                    <div className="guests-stepper">
                      <button
                        className="guests-step"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        disabled={guests <= 1}
                        aria-label="Decrease guests"
                      >
                        −
                      </button>
                      <span className="guests-count">{guests}</span>
                      <button
                        className="guests-step"
                        onClick={() => setGuests((g) => Math.min(booking.maxGuests, g + 1))}
                        disabled={guests >= booking.maxGuests}
                        aria-label="Increase guests"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button className="guests-done" onClick={() => setGuestsOpen(false)}>
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="booking-cancellation">
            Free cancellation before <strong>{booking.freeCancellationBefore}</strong>
          </p>

          <button className="booking-reserve" onClick={handleReserve} disabled={reserving}>
            {reserving ? "Reserving…" : "Reserve"}
          </button>

          {reservation ? (
            <p className="booking-confirmed">
              ✓ Booking confirmed · #{reservation.confirmationCode}
            </p>
          ) : error ? (
            <p className="booking-error">{error}</p>
          ) : (
            <p className="booking-note">You won't be charged yet</p>
          )}
        </div>

        <div className="booking-report">
          <Flag size={16} />
          <button type="button" className="report-link">Report this listing</button>
        </div>
      </div>
    </aside>
  );
}
