import { Link } from "react-router-dom";
import { EVENT_TYPES } from "../data/eventTypes";
import { getTheme } from "../styles/theme";

export default function EventsPage() {
  return (
    <div className="page-wrapper">
      <section className="page-header">
        <p className="page-label">What we do</p>
        <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(36px,5vw,58px)", fontWeight:300 }}>
          Our event services
        </h1>
        <p className="page-sub">
          Tailored experiences for every occasion — from grand weddings along Kerala's backwaters
          to intimate cultural celebrations. Click any service to explore its full offering.
        </p>
      </section>

      <div className="events-grid" style={{ marginTop: "2rem" }}>
        {EVENT_TYPES.map((event, i) => {
          const theme = getTheme(event.color);
          return (
            <Link
              key={event.id}
              to={`/events/${event.id}`}
              className="event-card au"
              style={{ "--card-accent": theme.accent, animationDelay: `${i * 0.07}s` }}
            >
              <div className="event-card-icon" style={{ color: theme.accent }}>
                <i className={`ti ti-${event.icon}`} />
              </div>
              <h2 className="event-card-title">{event.label}</h2>
              <p className="event-card-tagline">{event.tagline}</p>
              <div className="event-card-tags">
                {event.tags.slice(0, 3).map(t => <span key={t} className="event-tag">{t}</span>)}
                {event.tags.length > 3 && <span className="event-tag-more">+{event.tags.length - 3}</span>}
              </div>
              <div className="event-card-meta">
                <span>{event.sections.length} sections</span>
                <span className="ec-arrow">↗</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div style={{ marginTop: "4rem" }}>
        <div className="cta-strip">
          <h2>Not sure what you need?</h2>
          <p>Tell us about your occasion and we'll suggest the perfect approach.</p>
          <Link to="/contact" className="btn-primary">Get in touch</Link>
        </div>
      </div>
    </div>
  );
}
