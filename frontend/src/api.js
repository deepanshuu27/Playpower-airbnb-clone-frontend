/**
 * api.js
 * -------
 * Talks to the Express backend. In development the base URL is empty and Vite
 * proxies /api to localhost:4000. In production set VITE_API_URL to the hosted
 * backend (e.g. https://airbnb-clone-api.onrender.com) at build time.
 *
 * fetchListing() falls back to a bundled /listing.json so the page always
 * renders even if the API is unreachable.
 */

// Base URL for the API (empty in dev → uses the Vite proxy).
const API = import.meta.env.VITE_API_URL || "";

export async function fetchListing() {
  try {
    const res = await fetch(`${API}/api/listing`);
    if (res.ok) return await res.json();
  } catch (err) {
    // Backend not reachable – fall through to the static copy.
  }
  const res = await fetch("/listing.json");
  return await res.json();
}

/**
 * Ask the backend for a live price breakdown. Returns the quote object, or null
 * if the backend isn't running (the caller then falls back to the static total).
 */
export async function fetchQuote({ checkIn, checkOut, guests, promo }) {
  try {
    const params = new URLSearchParams({ checkIn, checkOut, guests });
    if (promo) params.set("promo", promo);
    const res = await fetch(`${API}/api/quote?${params.toString()}`);
    if (res.ok) return await res.json();
  } catch (err) {
    /* backend offline */
  }
  return null;
}

/**
 * Create a reservation. Returns { ok: true, data } on success, or
 * { ok: false, error } with a friendly message.
 */
export async function createReservation(body) {
  try {
    const res = await fetch(`${API}/api/reservations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    if (res.ok) return { ok: true, data };
    return { ok: false, error: (data && data.error) || "Could not complete the reservation" };
  } catch (err) {
    return { ok: false, error: "Couldn't reach the server. Is the backend running?" };
  }
}
