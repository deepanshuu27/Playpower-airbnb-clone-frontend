/**
 * Icons.jsx
 * ----------
 * All inline SVG icons used across the app, matching Airbnb's line-icon style.
 * Keeping them here (instead of an icon font or external library) means the
 * clone has no extra dependencies and every icon inherits the current text
 * colour via `currentColor`.
 *
 * Two things are exported:
 *   - Named icon components (e.g. <Search />, <Heart />) for one-off use.
 *   - `AmenityIcon` / `CategoryIcon` lookups, driven by the string keys in the
 *     listing data so the data file stays simple.
 */

// Small helper so every icon shares the same default props.
const svg = (props, children, viewBox = "0 0 32 32") => (
  <svg
    viewBox={viewBox}
    width={props.size || 24}
    height={props.size || 24}
    fill={props.fill || "none"}
    className={props.className}
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

const stroke = {
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  fill: "none",
};

/* ---------- Brand / header ---------- */

// The full "airbnb" logo: the belo mark + the wordmark, both in brand pink.
// The wordmark is rendered as styled text (a close match to Airbnb Cereal),
// which is far more reliable than a hand-traced path.
export function AirbnbLogo({ height = 32 }) {
  return (
    <span className="airbnb-logo" role="img" aria-label="Airbnb">
      <svg viewBox="0 0 32 32" height={height} width={height} aria-hidden="true">
        <path
          fill="#FF385C"
          d="M16 1c-1.7 0-3 .9-4 2.6-.8 1.4-4.6 9-6.9 13.5C2.9 21 2 23 2 25c0 3.3 2.5 6 6 6 2 0 4-1 8-5 4 4 6 5 8 5 3.5 0 6-2.7 6-6 0-2-.9-4-3.1-7.9C24.6 12.6 20.8 5 20 3.6 19 1.9 17.7 1 16 1zm0 3c.6 0 1.1.4 1.6 1.2C18.3 6.4 22 13.8 24.2 18c2 3.7 2.8 5.4 2.8 7 0 1.6-1.3 3-3 3-1.2 0-2.9-.8-6-4 3.1-3.9 4-6 4-8 0-3.3-2.6-6-6-6s-6 2.7-6 6c0 2 .9 4.1 4 8-3.1 3.2-4.8 4-6 4-1.7 0-3-1.4-3-3 0-1.6.8-3.3 2.8-7C9.8 13.8 13.5 6.4 14.4 5.2 14.9 4.4 15.4 4 16 4zm0 9c1.7 0 3 1.4 3 3 0 1.2-.6 2.8-3 5.8-2.4-3-3-4.6-3-5.8 0-1.6 1.3-3 3-3z"
        />
      </svg>
      <span className="airbnb-logo-text" style={{ fontSize: height * 0.72 }}>
        airbnb
      </span>
    </span>
  );
}

export function SearchIcon(p) {
  return svg(p, (
    <g {...stroke}>
      <circle cx="14" cy="14" r="9" />
      <path d="M21 21l6 6" />
    </g>
  ));
}

export function Globe(p) {
  return svg(p, (
    <g {...stroke}>
      <circle cx="16" cy="16" r="12" />
      <path d="M4 16h24M16 4c3.5 3.5 3.5 20.5 0 24M16 4c-3.5 3.5-3.5 20.5 0 24" />
    </g>
  ));
}

export function Menu(p) {
  return svg(p, (
    <g {...stroke}>
      <path d="M4 10h24M4 16h24M4 22h24" />
    </g>
  ));
}

export function Share(p) {
  return svg(p, (
    <g {...stroke}>
      <path d="M27 18v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M16 3v20M9 10l7-7 7 7" />
    </g>
  ));
}

export function Heart(p) {
  return svg(p, (
    <path
      d="M16 28C7 22 3 16.5 3 11.5 3 7.4 6.1 4.5 9.8 4.5c2.3 0 4.5 1.1 6.2 3.2 1.7-2.1 3.9-3.2 6.2-3.2 3.7 0 6.8 2.9 6.8 7 0 5-4 10.5-13 16.5z"
      fill={p.filled ? "#ff385c" : "none"}
      stroke={p.filled ? "#ff385c" : "currentColor"}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  ));
}

/* ---------- Generic UI ---------- */

export function Star(p) {
  return svg(p, (
    <path
      d="M16 2l4.2 8.6 9.5 1.4-6.9 6.7 1.6 9.5L16 24l-8.4 4.4 1.6-9.5L2.3 12l9.5-1.4z"
      fill="currentColor"
    />
  ), "0 0 32 32");
}

export function ChevronDown(p) {
  return svg(p, <path d="M8 12l8 8 8-8" {...stroke} />);
}
export function ChevronRight(p) {
  return svg(p, <path d="M12 6l10 10-10 10" {...stroke} />);
}
export function ChevronLeft(p) {
  return svg(p, <path d="M20 6L10 16l10 10" {...stroke} />);
}

export function Grid(p) {
  return svg(p, (
    <g fill="currentColor">
      <rect x="4" y="4" width="10" height="10" rx="2" />
      <rect x="18" y="4" width="10" height="10" rx="2" />
      <rect x="4" y="18" width="10" height="10" rx="2" />
      <rect x="18" y="18" width="10" height="10" rx="2" />
    </g>
  ));
}

// 3x3 grid of small squares – lightbox "back to gallery" icon.
export function GridDots(p) {
  const pos = [6, 15, 24];
  return svg(p, (
    <g fill="currentColor">
      {pos.flatMap((y) =>
        pos.map((x) => <rect key={`${x}-${y}`} x={x - 2.5} y={y - 2.5} width="5" height="5" rx="1.2" />)
      )}
    </g>
  ));
}

export function Close(p) {
  return svg(p, <path d="M7 7l18 18M25 7L7 25" {...stroke} />);
}

export function ArrowLeft(p) {
  return svg(p, <path d="M20 4L8 16l12 12" {...stroke} />);
}

export function Flag(p) {
  return svg(p, (
    <g {...stroke}>
      <path d="M7 3v26" />
      <path d="M7 5h16l-3 5 3 5H7" />
    </g>
  ));
}

export function Home(p) {
  return svg(p, (
    <g {...stroke}>
      <path d="M5 15L16 5l11 10" />
      <path d="M8 13v13h16V13" />
      <path d="M13 26v-7h6v7" />
    </g>
  ));
}
export function Plus(p) {
  return svg(p, <path d="M16 7v18M7 16h18" {...stroke} />);
}
export function Minus(p) {
  return svg(p, <path d="M7 16h18" {...stroke} />);
}

// Highlight icons (overview section)
const highlightPaths = {
  outdoor: (
    <g {...stroke}>
      <path d="M16 4c2 3.5 4.5 5.5 4.5 9A4.5 4.5 0 0 1 16 17.5 4.5 4.5 0 0 1 11.5 13c0-1.6.8-2.7 1.7-3.6.4 1.7 1.3 2.3 1.8 2.8-.2-2.8-1-4.7 1-8.2z" />
      <path d="M6 23h20M9 27h14" />
    </g>
  ),
  cool: (
    <g {...stroke}>
      <circle cx="16" cy="16" r="2.2" />
      <path d="M16 14c-.5-5 .5-9 3.5-9s2.5 5.5-3.5 9" />
      <path d="M18 16c5-.5 9 .5 9 3.5s-5.5 2.5-9-3.5" />
      <path d="M16 18c.5 5-.5 9-3.5 9s-2.5-5.5 3.5-9" />
      <path d="M14 16c-5 .5-9-.5-9-3.5s5.5-2.5 9 3.5" />
    </g>
  ),
  selfCheckin: (
    <g {...stroke}>
      <rect x="8" y="4" width="16" height="24" rx="1" />
      <circle cx="19" cy="16" r="1.3" fill="currentColor" stroke="none" />
    </g>
  ),
};
export function HighlightIcon({ name, size = 30 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" fill="none">
      {highlightPaths[name] || highlightPaths.outdoor}
    </svg>
  );
}

// Host-fact icons (host details section)
const factPaths = {
  person: (
    <g {...stroke}>
      <circle cx="16" cy="11" r="5" />
      <path d="M6 27c0-5 4-8 10-8s10 3 10 8" />
    </g>
  ),
  balloon: (
    <g {...stroke}>
      <ellipse cx="16" cy="12" rx="7" ry="8" />
      <path d="M16 20v3l-2 3h4l-2-3" />
    </g>
  ),
  school: (
    <g {...stroke}>
      <path d="M4 12l12-5 12 5-12 5z" />
      <path d="M9 15v6c0 1.2 3 3 7 3s7-1.8 7-3v-6" />
      <path d="M28 12v7" />
    </g>
  ),
  chat: (
    <g {...stroke}>
      <path d="M5 7h22v15H14l-6 5v-5H5z" />
    </g>
  ),
};
export function FactIcon({ name, size = 24 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" fill="none">
      {factPaths[name] || factPaths.person}
    </svg>
  );
}

// Shield used in the "protect your payment" note + Safety & property.
export function Shield(p) {
  return svg(p, (
    <path
      d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z"
      {...stroke}
    />
  ));
}

// Calendar with an X – "Things to know" cancellation policy.
export function CalendarX(p) {
  return svg(p, (
    <g {...stroke}>
      <rect x="5" y="7" width="22" height="20" rx="2" />
      <path d="M5 12h22M10 4v5M22 4v5" />
      <path d="M13 17l6 6M19 17l-6 6" />
    </g>
  ));
}

// Key – "Things to know" house rules.
export function Key(p) {
  return svg(p, (
    <g {...stroke}>
      <circle cx="11" cy="11" r="6" />
      <path d="M15.5 15.5L27 27M22 24l3-3M25 27l3-3" />
    </g>
  ));
}

// Lookup for the "Things to know" column icons.
export function ThingsIcon({ name, size = 26 }) {
  if (name === "key") return <Key size={size} />;
  if (name === "shield") return <Shield size={size} />;
  return <CalendarX size={size} />;
}

// Small verified checkmark badge used on the host logo.
export function VerifiedBadge({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        fill="#ff385c"
        d="M12 1.5c1.2 1 2.7 1.6 4.3 1.6h.6c.6 0 1.1.5 1.1 1.1v.6c0 1.6.6 3.1 1.6 4.3.4.5.4 1.1 0 1.6-1 1.2-1.6 2.7-1.6 4.3v.6c0 .6-.5 1.1-1.1 1.1h-.6c-1.6 0-3.1.6-4.3 1.6-.5.4-1.1.4-1.6 0-1.2-1-2.7-1.6-4.3-1.6h-.6c-.6 0-1.1-.5-1.1-1.1v-.6c0-1.6-.6-3.1-1.6-4.3-.4-.5-.4-1.1 0-1.6 1-1.2 1.6-2.7 1.6-4.3v-.6c0-.6.5-1.1 1.1-1.1h.6c1.6 0 3.1-.6 4.3-1.6.5-.4 1.1-.4 1.6 0z"
      />
      <path d="M8.5 12l2.3 2.3 4.7-4.7" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// A single laurel branch. The right side is the same branch mirrored with a CSS
// transform, so the two together form the "Guest favourite" wreath around the
// score. Leaves sit on the outer edge; the stem curves inward toward the number.
export function Laurel({ side = "left", size = 100 }) {
  const leaves = [
    [26, 77, -18],
    [19, 64, -34],
    [13, 50, -50],
    [11, 36, -68],
    [13, 22, -88],
    [19, 11, -106],
  ];
  return (
    <svg
      viewBox="0 0 40 92"
      width={size * 0.44}
      height={size}
      aria-hidden="true"
      style={{ transform: side === "right" ? "scaleX(-1)" : "none" }}
    >
      <path
        d="M33 89 C 12 73, 7 43, 21 5"
        fill="none"
        stroke="#222"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {leaves.map(([x, y, r], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="8.5"
          ry="3.8"
          fill="#222"
          transform={`rotate(${r} ${x} ${y})`}
        />
      ))}
    </svg>
  );
}

/* ---------- Lightbox arrows (circular) ---------- */
export function CircleArrowLeft(p) {
  return svg(p, <path d="M19 8l-8 8 8 8" {...stroke} strokeWidth="2.4" />);
}
export function CircleArrowRight(p) {
  return svg(p, <path d="M13 8l8 8-8 8" {...stroke} strokeWidth="2.4" />);
}

/* ---------- Amenity icons ---------- */
// Keyed by the `icon` string in listing.amenities.
const amenityPaths = {
  kitchen: (
    <g {...stroke}>
      <path d="M6 3v10a3 3 0 0 0 6 0V3M9 3v26" />
      <path d="M23 3c-3 0-5 3-5 8s2 6 4 6h1v12" />
    </g>
  ),
  wifi: (
    <g {...stroke}>
      <path d="M3 12c7.5-6.5 18.5-6.5 26 0" />
      <path d="M8 17c4.7-4 11.3-4 16 0" />
      <path d="M13 22c1.8-1.5 4.2-1.5 6 0" />
      <circle cx="16" cy="26" r="1.4" fill="currentColor" stroke="none" />
    </g>
  ),
  workspace: (
    <g {...stroke}>
      <rect x="4" y="6" width="24" height="15" rx="1" />
      <path d="M10 26h12M16 21v5" />
    </g>
  ),
  parking: (
    <g {...stroke}>
      <rect x="4" y="4" width="24" height="24" rx="4" />
      <path d="M12 23V9h5a4 4 0 0 1 0 8h-5" />
    </g>
  ),
  pool: (
    <g {...stroke}>
      <path d="M3 26c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2" />
      <path d="M3 20c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2" />
      <path d="M10 18V7a3 3 0 0 1 6 0M22 18V7a3 3 0 0 0-6 0" />
    </g>
  ),
  hotTub: (
    <g {...stroke}>
      <path d="M4 15h24v3a8 8 0 0 1-8 8h-8a8 8 0 0 1-8-8v-3z" />
      <path d="M9 15V8a2 2 0 0 1 4 0M17 6l2 2-2 2M23 6l2 2-2 2" />
    </g>
  ),
  pets: (
    <g fill="currentColor">
      <ellipse cx="9" cy="12" rx="2.4" ry="3.2" />
      <ellipse cx="16" cy="9" rx="2.4" ry="3.4" />
      <ellipse cx="23" cy="12" rx="2.4" ry="3.2" />
      <path d="M16 15c-3.5 0-6 2.8-6 5.6 0 2 1.4 3.4 3.3 3.4 1.2 0 1.8-.6 2.7-.6s1.5.6 2.7.6c1.9 0 3.3-1.4 3.3-3.4 0-2.8-2.5-5.6-6-5.6z" />
    </g>
  ),
  camera: (
    <g {...stroke}>
      <rect x="4" y="9" width="15" height="8" rx="2" />
      <circle cx="9" cy="13" r="2" />
      <path d="M19 10.5l7-2.5v10l-7-2.5z" />
      <path d="M11 17v3a2 2 0 0 1-2 2H5" />
    </g>
  ),
  coAlarm: (
    <g {...stroke}>
      <circle cx="16" cy="16" r="12" />
      <path d="M11 14a3 3 0 0 1 0 4M21 14a3 3 0 0 0 0 4" />
      <circle cx="16" cy="16" r="2.5" />
    </g>
  ),
  smokeAlarm: (
    <g {...stroke}>
      <circle cx="16" cy="16" r="12" />
      <circle cx="16" cy="16" r="4" />
    </g>
  ),

  /* ----- Extended set for the full "What this place offers" modal ----- */
  hairdryer: (
    <g {...stroke}>
      <path d="M5 9h13a4 4 0 0 1 0 8h-6l-2 6H8l1-6H5a2.5 2.5 0 0 1 0-5z" />
      <circle cx="12" cy="13" r="2.2" />
    </g>
  ),
  cleaningProducts: (
    <g {...stroke}>
      <rect x="9" y="12" width="9" height="16" rx="2" />
      <path d="M12 12V8h4v4M16 10h4l2 3" />
    </g>
  ),
  shampoo: (
    <g {...stroke}>
      <rect x="10" y="12" width="9" height="16" rx="2" />
      <path d="M13 12V9h3v3M13 6h4M15 6v3" />
    </g>
  ),
  conditioner: (
    <g {...stroke}>
      <rect x="10" y="10" width="10" height="18" rx="3" />
      <path d="M13 10V6h4v4M12 17h6" />
    </g>
  ),
  bodySoap: (
    <g {...stroke}>
      <rect x="10" y="13" width="9" height="15" rx="2" />
      <path d="M13 13v-3h4M11 7h5l1 3" />
    </g>
  ),
  hotWater: (
    <g {...stroke}>
      <path d="M4 9h9v5M13 11h9v3h-5v3a3 3 0 0 1-6 0" />
      <path d="M8 22l1.6 3.2a1.8 1.8 0 0 1-3.2 0z" />
    </g>
  ),
  showerGel: (
    <g {...stroke}>
      <rect x="9" y="12" width="8" height="16" rx="2" />
      <path d="M11 12V9h4v3" />
      <circle cx="20" cy="9" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="22" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </g>
  ),
  washer: (
    <g {...stroke}>
      <rect x="6" y="4" width="20" height="24" rx="2" />
      <circle cx="16" cy="17" r="6" />
      <circle cx="10" cy="9" r="1" fill="currentColor" stroke="none" />
      <circle cx="14" cy="9" r="1" fill="currentColor" stroke="none" />
    </g>
  ),
  hangers: (
    <g {...stroke}>
      <path d="M14 9a2 2 0 1 1 3 1.7c-.7.5-1 .9-1 1.8v1" />
      <path d="M16 13.5 5 21a1 1 0 0 0 .6 1.9h20.8A1 1 0 0 0 27 21z" />
    </g>
  ),
  bedLinen: (
    <g {...stroke}>
      <rect x="6" y="8" width="20" height="16" rx="2" />
      <path d="M6 13h20M11 8v5" />
    </g>
  ),
  blinds: (
    <g {...stroke}>
      <rect x="6" y="5" width="20" height="20" rx="1" />
      <path d="M6 10h20M6 15h20M6 20h20M16 20v6" />
    </g>
  ),
  iron: (
    <g {...stroke}>
      <path d="M5 18c0-4 3-7 8-7h11l-2 7z" />
      <path d="M5 18v3h16M20 11V8h-4" />
    </g>
  ),
  dryingRack: (
    <g {...stroke}>
      <path d="M6 26V12l10-6 10 6v14" />
      <path d="M6 16h20M6 21h20" />
    </g>
  ),
  clothingStorage: (
    <g {...stroke}>
      <rect x="7" y="4" width="18" height="24" rx="1" />
      <path d="M16 4v24M13 14v3M19 14v3" />
    </g>
  ),
  tv: (
    <g {...stroke}>
      <rect x="4" y="6" width="24" height="16" rx="2" />
      <path d="M11 26h10M16 22v4" />
    </g>
  ),
  soundSystem: (
    <g {...stroke}>
      <rect x="9" y="4" width="14" height="24" rx="2" />
      <circle cx="16" cy="19" r="4" />
      <circle cx="16" cy="9" r="1.5" />
    </g>
  ),
  ac: (
    <g {...stroke}>
      <rect x="4" y="7" width="24" height="10" rx="2" />
      <path d="M7 12h14M8 21c1 0 1-1.5 2-1.5M15 22c1 0 1-2 2-2M22 21c1 0 1-1.5 2-1.5" />
    </g>
  ),
  ceilingFan: (
    <g {...stroke}>
      <circle cx="16" cy="16" r="2" />
      <path d="M16 6v3M16 14c-5-1-8 1-8-1s3-4 8 1M16 14c5-1 8 1 8-1s-3-4-8 1M16 18c-1 4 1 7-1 7s-2-4 1-7" />
    </g>
  ),
  heating: (
    <g {...stroke}>
      <rect x="6" y="8" width="20" height="14" rx="2" />
      <path d="M11 8v14M16 8v14M21 8v14M6 24v2M26 24v2" />
    </g>
  ),
  fireExtinguisher: (
    <g {...stroke}>
      <rect x="11" y="10" width="8" height="16" rx="3" />
      <path d="M13 10V7h4M17 8l4-2M15 4h2" />
    </g>
  ),
  firstAid: (
    <g {...stroke}>
      <rect x="5" y="9" width="22" height="16" rx="2" />
      <path d="M16 13v8M12 17h8" />
    </g>
  ),
  refrigerator: (
    <g {...stroke}>
      <rect x="8" y="4" width="16" height="24" rx="2" />
      <path d="M8 13h16M12 8v3M12 16v4" />
    </g>
  ),
  microwave: (
    <g {...stroke}>
      <rect x="4" y="8" width="24" height="16" rx="2" />
      <rect x="7" y="11" width="13" height="10" />
      <circle cx="24" cy="13" r="1" fill="currentColor" stroke="none" />
    </g>
  ),
  cookingBasics: (
    <g {...stroke}>
      <path d="M6 12h20v6a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" />
      <path d="M4 12h2M26 12h2M12 8c0-1 0-2 1-2M18 8c0-1 0-2 1-2" />
    </g>
  ),
  dishes: (
    <g {...stroke}>
      <circle cx="13" cy="16" r="9" />
      <circle cx="13" cy="16" r="5" />
      <path d="M25 6v20M25 6c-2 0-2 6 0 6" />
    </g>
  ),
  freezer: (
    <g {...stroke}>
      <rect x="7" y="5" width="18" height="22" rx="2" />
      <path d="M16 10v12M11 13l10 6M21 13l-10 6" />
    </g>
  ),
  stove: (
    <g {...stroke}>
      <rect x="5" y="5" width="22" height="22" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <circle cx="20" cy="12" r="3" />
      <circle cx="12" cy="20" r="3" />
      <circle cx="20" cy="20" r="3" />
    </g>
  ),
  oven: (
    <g {...stroke}>
      <rect x="5" y="5" width="22" height="22" rx="2" />
      <path d="M5 12h22M9 8.5h2M15 8.5h8" />
      <rect x="9" y="15" width="14" height="9" rx="1" />
    </g>
  ),
  kettle: (
    <g {...stroke}>
      <path d="M8 14h16l-2 10a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" />
      <path d="M8 14l-3-3M22 15c2-2 3 1 3 3M12 10h8" />
    </g>
  ),
  coffeeMaker: (
    <g {...stroke}>
      <path d="M6 4h20v8H6z" />
      <path d="M8 12v6a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-6M13 24h6M16 15v3" />
    </g>
  ),
  diningTable: (
    <g {...stroke}>
      <path d="M4 12h24M6 12v12M26 12v12M10 12l-2-4h16l-2 4" />
    </g>
  ),
  toaster: (
    <g {...stroke}>
      <rect x="6" y="12" width="20" height="12" rx="3" />
      <path d="M12 12v-2M18 12v-2M22 15v3" />
    </g>
  ),
  blender: (
    <g {...stroke}>
      <path d="M11 4h10l-1 12h-8z" />
      <path d="M12 16v6h8v-6M14 22v3M18 22v3M13 8h6M13 12h6" />
    </g>
  ),
  privateEntrance: (
    <g {...stroke}>
      <rect x="8" y="5" width="12" height="22" />
      <circle cx="17" cy="16" r="1" fill="currentColor" stroke="none" />
      <path d="M22 16h6M25 13l3 3-3 3" />
    </g>
  ),
  patio: (
    <g {...stroke}>
      <path d="M16 20c-3 0-5-3-5-6s2-6 5-9c3 3 5 6 5 9s-2 6-5 6z" />
      <path d="M16 20v6M6 26h20" />
    </g>
  ),
  outdoorFurniture: (
    <g {...stroke}>
      <path d="M7 8v9h14V8M7 17l-1 7M21 17l1 7M4 17h20" />
    </g>
  ),
  gym: (
    <g {...stroke}>
      <path d="M4 12v8M8 9v14M24 9v14M28 12v8M8 16h16" />
    </g>
  ),
  elevator: (
    <g {...stroke}>
      <rect x="7" y="4" width="18" height="24" rx="1" />
      <path d="M16 4v24M12 12l-2 3h4zM20 20l2-3h-4z" />
    </g>
  ),
  longTerm: (
    <g {...stroke}>
      <rect x="5" y="7" width="22" height="20" rx="2" />
      <path d="M5 13h22M11 4v5M21 4v5" />
    </g>
  ),
  selfCheckin: (
    <g {...stroke}>
      <rect x="8" y="4" width="16" height="24" rx="1" />
      <circle cx="19" cy="16" r="1.2" fill="currentColor" stroke="none" />
    </g>
  ),
};

export function AmenityIcon({ name, size = 24 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" fill="none">
      {amenityPaths[name] || amenityPaths.kitchen}
    </svg>
  );
}

/* ---------- Rating category icons ---------- */
const categoryPaths = {
  cleanliness: (
    <g {...stroke}>
      <rect x="9" y="13" width="9" height="15" rx="2" />
      <path d="M9 17h9" />
      <path d="M12 13v-3h4v3" />
      <path d="M16 11h5l3 3" />
      <path d="M25 7v2M28 9v1M26 11v1" />
    </g>
  ),
  accuracy: (
    <g {...stroke}>
      <path d="M6 4h14l6 6v18H6z" />
      <path d="M20 4v6h6" />
      <path d="M11 18l3 3 6-6" />
    </g>
  ),
  checkin: (
    <g {...stroke}>
      <circle cx="11" cy="12" r="6" />
      <path d="M15 16l10 10M22 23l3-3M25 26l3-3" />
    </g>
  ),
  communication: (
    <g {...stroke}>
      <path d="M4 6h24v16H12l-6 5v-5H4z" />
    </g>
  ),
  location: (
    <g {...stroke}>
      <path d="M11 4L4 7v21l7-3 10 4 7-3V5l-7 3z" />
      <path d="M11 4v21M21 8v21" />
    </g>
  ),
  value: (
    <g {...stroke}>
      <path d="M17 4H6v11l13 13 11-11z" />
      <circle cx="11" cy="10" r="2" fill="currentColor" stroke="none" />
    </g>
  ),
};

export function CategoryIcon({ name, size = 30 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" fill="none">
      {categoryPaths[name] || categoryPaths.accuracy}
    </svg>
  );
}
