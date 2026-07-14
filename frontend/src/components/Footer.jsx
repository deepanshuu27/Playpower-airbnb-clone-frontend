/**
 * Footer.jsx
 * -----------
 * A minimal footer bar to close out the page, in Airbnb's style.
 */
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© 2026 Airbnb clone · Built for a take-home task</span>
        <span className="footer-links">
          <a href="/">Privacy</a>
          <a href="/">Terms</a>
          <a href="/">Sitemap</a>
        </span>
      </div>
    </footer>
  );
}
