/**
 * TitleBar.jsx
 * -------------
 * The listing title (H1) with the Share and Save actions on the right,
 * shown just above the hero gallery.
 */
import { useState } from "react";
import { Share, Heart } from "./Icons";
import "../styles/title-bar.css";

export default function TitleBar({ listing }) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="title-bar">
      <h1 className="title-bar-heading">{listing.title}</h1>
      <div className="title-bar-actions">
        <button className="title-action">
          <Share size={16} />
          <span>Share</span>
        </button>
        <button
          className="title-action"
          aria-pressed={saved}
          onClick={() => setSaved((s) => !s)}
        >
          <span className={`title-heart ${saved ? "is-saved" : ""}`}>
            <Heart size={16} filled={saved} />
          </span>
          <span>{saved ? "Saved" : "Save"}</span>
        </button>
      </div>
    </div>
  );
}
