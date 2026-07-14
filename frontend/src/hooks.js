/**
 * hooks.js
 * ---------
 * Small reusable React hooks shared by several components.
 */
import { useEffect, useState } from "react";

/**
 * Locks background scrolling while an overlay (Photo Tour / Lightbox) is open,
 * and restores it when closed. Also compensates for the scrollbar width so the
 * page doesn't shift.
 */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.classList.add("no-scroll");
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.classList.remove("no-scroll");
      document.body.style.paddingRight = "";
    };
  }, [locked]);
}

/**
 * Tracks which page section is currently in view, so the sticky sub-nav can
 * highlight the matching tab. `sectionIds` is an array like ["photos", ...].
 */
export function useScrollSpy(sectionIds, offset = 120) {
  const [active, setActive] = useState(sectionIds[0]);
  useEffect(() => {
    function onScroll() {
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - offset <= 0) current = id;
      }
      setActive(current);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sectionIds, offset]);
  return active;
}

/**
 * Returns true once the page has been scrolled past `threshold` pixels.
 * Used to reveal the sticky sub-nav after the user scrolls past the gallery.
 */
export function useScrolledPast(threshold) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    function onScroll() {
      setPast(window.scrollY > threshold);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return past;
}
