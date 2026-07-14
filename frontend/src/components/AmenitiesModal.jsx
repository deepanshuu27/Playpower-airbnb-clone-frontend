/**
 * AmenitiesModal.jsx
 * -------------------
 * The "What this place offers" dialog, opened from "Show all N amenities".
 * Shows every amenity grouped by category (Bathroom, Kitchen and dining, …),
 * each row with its icon; unavailable items are struck through.
 *
 * Accessibility: it's a modal dialog — Escape closes it, focus moves to the
 * close button on open and returns to the trigger on close, background scroll
 * is locked, and clicking the backdrop closes it.
 */
import { useEffect, useRef } from "react";
import { AmenityIcon, Close } from "./Icons";
import { useLockBodyScroll } from "../hooks";
import "../styles/amenities-modal.css";

export default function AmenitiesModal({ groups, onClose }) {
  const closeBtnRef = useRef(null);
  useLockBodyScroll(true);

  useEffect(() => {
    const trigger = document.activeElement;
    closeBtnRef.current?.focus();
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (trigger instanceof HTMLElement) trigger.focus();
    };
  }, [onClose]);

  function onBackdrop(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="am-modal" onClick={onBackdrop}>
      <div className="am-panel" role="dialog" aria-modal="true" aria-label="What this place offers">
        <div className="am-panel-head">
          <button className="am-close" ref={closeBtnRef} onClick={onClose} aria-label="Close">
            <Close size={16} />
          </button>
        </div>

        <div className="am-panel-body">
          <h2 className="am-title">What this place offers</h2>

          {groups.map((group) => (
            <section className="am-group" key={group.category}>
              <h3 className="am-group-title">{group.category}</h3>
              <ul className="am-list">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className={`am-item ${item.available === false ? "am-item--unavailable" : ""}`}
                  >
                    <AmenityIcon name={item.icon} size={24} />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
