/**
 * Header.jsx
 * -----------
 * The top navigation bar: Airbnb logo, the compact search pill in the middle,
 * and the "Become a host" / globe / menu controls on the right. It scrolls away
 * with the page (the StickyNav takes over once you scroll past the gallery).
 */
import { AirbnbLogo, SearchIcon, Globe, Menu } from "./Icons";
import "../styles/header.css";

// The little house illustration shown at the start of the search pill.
function SearchHouse() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <path d="M4 15L16 5l12 10v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" fill="#f0f0f0" stroke="#b0b0b0" strokeWidth="1.2" />
      <path d="M11 27v-7h10v7" fill="#fff" stroke="#b0b0b0" strokeWidth="1.2" />
      <path d="M3 15L16 4l13 11" fill="none" stroke="#ff385c" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="18.5" y="8" width="3" height="4" fill="#ff385c" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="header-logo" href="/" aria-label="Airbnb home">
          <AirbnbLogo height={32} />
        </a>

        <div className="header-search" role="search">
          <span className="header-search-house">
            <SearchHouse />
          </span>
          <button className="search-segment">Anywhere</button>
          <span className="search-divider" />
          <button className="search-segment">Anytime</button>
          <span className="search-divider" />
          <button className="search-segment search-segment--muted">Add guests</button>
          <button className="search-btn" aria-label="Search">
            <SearchIcon size={16} />
          </button>
        </div>

        <nav className="header-right">
          <a className="header-host" href="/">Become a host</a>
          <button className="header-icon-btn" aria-label="Choose a language and region">
            <Globe size={18} />
          </button>
          <button className="header-menu" aria-label="Main navigation menu">
            <Menu size={16} />
          </button>
        </nav>
      </div>
    </header>
  );
}
