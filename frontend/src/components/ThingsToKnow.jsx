/**
 * ThingsToKnow.jsx
 * -----------------
 * The "Things to know" section: three columns (Cancellation policy, House rules,
 * Safety & property), each with an icon, a few short lines, and a "Learn more".
 */
import { ThingsIcon } from "./Icons";
import "../styles/things-to-know.css";

export default function ThingsToKnow({ groups }) {
  return (
    <section className="things section">
      <h2 className="section-title">Things to know</h2>
      <div className="things-grid">
        {groups.map((group) => (
          <div className="things-col" key={group.title}>
            <ThingsIcon name={group.icon} size={26} />
            <h3 className="things-col-title">{group.title}</h3>
            <ul className="things-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button className="things-more" type="button">Learn more</button>
          </div>
        ))}
      </div>
    </section>
  );
}
