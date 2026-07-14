/**
 * Description.jsx
 * ----------------
 * The listing description. Collapsed by default (a few lines with a fade-out and
 * "Show more"); expands to the full text with "Show less". Shows the
 * "automatically translated" banner above it when the data flags it.
 */
import { useState } from "react";
import { ChevronRight } from "./Icons";
import "../styles/description.css";

export default function Description({ listing }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="desc">
      {listing.descriptionTranslated && (
        <div className="desc-translated">
          Some info has been automatically translated.{" "}
          <a href="/">Show original</a>
        </div>
      )}

      <div className={`desc-body ${expanded ? "" : "is-collapsed"}`}>
        <p className="desc-text">{listing.description}</p>
      </div>

      <button className="desc-toggle" onClick={() => setExpanded((v) => !v)}>
        <span>{expanded ? "Show less" : "Show more"}</span>
        <ChevronRight size={14} />
      </button>
    </section>
  );
}
