import { Link } from "react-router-dom";
import { EVENT_TYPES } from "../data/eventTypes";
import { getTheme } from "../styles/theme";

const EVENT_IMAGES = {
  weddings:    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=85",
  corporate:   "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900&q=85",
  birthdays:   "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=85",
  cultural:    "https://images.unsplash.com/photo-1567591370420-08e3879e60c5?w=900&q=85",
  social:      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=900&q=85",
  destination: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&q=85",
};

export default function HomePage() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="home-hero">
        <div className="home-hero-bg" />
        <div className="home-hero-content">
          <div className="home-hero-label lbl au">Kerala's Premier Event Studio</div>
          <h1 className="home-hero-heading au d2">
            Every <em>celebration,</em><br />
            <strong>perfectly</strong> planned.
          </h1>
          <p className="home-hero-sub au d3">
            From intimate Kerala housewarmings to grand destination weddings —
            we craft experiences that live on in memory.
          </p>
          <div className="home-hero-ctas">
            <Link to="/events" className="btn-gold au d4">Explore events</Link>
            <Link to="/contact" className="btn-outline au d4">Get a quote</Link>
          </div>
          <div className="hero-stats">
            {[
              { num: "12+",  label: "Years experience" },
              { num: "850+", label: "Events delivered" },
              { num: "98%",  label: "Client satisfaction" },
              { num: "24/7", label: "Dedicated support" },
            ].map(s => (
              <div key={s.label}>
                <div className="hero-stat-num">{s.num}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-scroll">
          <div className="hero-scroll-line" />
          Scroll
        </div>
      </section>

      {/* ── Alternating event rows ── */}
      <section className="alt-section">
        <div className="alt-section-inner">
          <div className="alt-section-header">
            <div className="lbl">What we do</div>
            <h2 className="alt-section-heading">
              Crafted for every <em>occasion</em>
            </h2>
            <Link to="/events" className="btn-outline alt-view-all">View all services</Link>
          </div>

          <div className="alt-list">
            {EVENT_TYPES.map((event, i) => {
              const theme = getTheme(event.color);
              const isEven = i % 2 === 0;
              return (
                <Link
                  key={event.id}
                  to={`/events/${event.id}`}
                  className={`alt-row ${isEven ? "alt-row--normal" : "alt-row--flip"}`}
                  style={{ "--row-accent": theme.accent }}
                >
                  {/* Text */}
                  <div className="alt-row-text">
                    <div className="alt-row-meta">
                      <span className="alt-row-num">0{i + 1}</span>
                      <div className="alt-row-line" />
                      <i className={`ti ti-${event.icon}`} style={{ fontSize: 18, color: theme.accent }} />
                    </div>
                    <h3 className="alt-row-title">{event.label}</h3>
                    <p className="alt-row-sub">{event.tagline}</p>
                    <div className="alt-row-tags">
                      {event.tags.map(t => (
                        <span key={t} className="event-tag">{t}</span>
                      ))}
                    </div>
                    <div className="alt-row-cta" style={{ color: theme.accent }}>
                      Explore {event.label} <span className="alt-row-arrow">↗</span>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="alt-row-img">
                    <img src={EVENT_IMAGES[event.id]} alt={event.label} loading="lazy" />
                    <div className="alt-row-img-tint" style={{ background: `linear-gradient(135deg, ${theme.accent}15, transparent 60%)` }} />
                    <div className={`alt-row-img-blend ${isEven ? "alt-row-img-blend--right" : "alt-row-img-blend--left"}`} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <div className="alt-cta-wrap">
        <div className="cta-strip">
          <div className="lbl" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>Start planning</div>
          <h2>Ready to create something <em>unforgettable?</em></h2>
          <p>Tell us about your vision and we'll bring it to life.</p>
          <Link to="/contact" className="btn-primary">Get in touch</Link>
        </div>
      </div>
    </div>
  );
}
