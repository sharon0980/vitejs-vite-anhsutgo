import { useState } from "react";

/* ── Hero images per event type ─────────────────────────── */
const HERO_IMAGES = {
  weddings:    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600&q=80",
  corporate:   "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1600&q=80",
  birthdays:   "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&q=80",
  cultural:    "https://images.unsplash.com/photo-1567591370420-08e3879e60c5?w=1600&q=80",
  social:      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1600&q=80",
  destination: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1600&q=80",
};

/* ── Gallery images per event type ─────────────────────── */
const GALLERY_IMAGES = {
  weddings: [
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=75",
    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=75",
    "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=800&q=75",
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=75",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=75",
  ],
  corporate: [
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=75",
    "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=75",
    "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=800&q=75",
    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=75",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=75",
  ],
  birthdays: [
    "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=75",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=75",
    "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=75",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=75",
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=75",
  ],
  cultural: [
    "https://images.unsplash.com/photo-1567591370420-08e3879e60c5?w=800&q=75",
    "https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?w=800&q=75",
    "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=75",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=75",
    "https://images.unsplash.com/photo-1604537466158-719b1972feb8?w=800&q=75",
  ],
  social: [
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=75",
    "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=75",
    "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=800&q=75",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=75",
    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=75",
  ],
  destination: [
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=75",
    "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&q=75",
    "https://images.unsplash.com/photo-1545126535-39c85ce2c6be?w=800&q=75",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=75",
    "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=75",
  ],
};

/* ── Shared section header ──────────────────────────────── */
function SectionHeader({ heading, theme }) {
  return (
    <div className="section-header">
      <h2 className="section-heading">{heading}</h2>
      <div className="section-divider" style={{ background: theme.accent }} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   HERO
══════════════════════════════════════════════════════════ */
export function HeroSection({ section, event, theme }) {
  const img = HERO_IMAGES[event.id] || HERO_IMAGES.weddings;
  return (
    <section className="section-hero">
      <div className="section-hero-bg" style={{ backgroundImage: `url('${img}')` }} />
      <div className="section-hero-inner">
        <div className="hero-label" style={{ color: theme.accent }}>
          <i className={`ti ti-${event.icon}`} aria-hidden="true" />
          {event.label}
        </div>
        <h1 className="hero-heading">{section.heading}</h1>
        <p className="hero-sub">{section.subheading}</p>
        <div className="hero-tags">
          {event.tags.map(t => (
            <span key={t} className="hero-tag" style={{ color: theme.accent, borderColor: `${theme.accent}33`, background: `${theme.accent}0D` }}>
              {t}
            </span>
          ))}
        </div>
        <div className="hero-ctas">
          <a href="#booking-form" className="btn-hero-primary" style={{ background: theme.accent, color: "#050505" }}>
            Book a consultation
          </a>
          <a href="#gallery" className="btn-hero-secondary">View our work</a>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   PACKAGES
══════════════════════════════════════════════════════════ */
export function PackagesSection({ section, theme }) {
  return (
    <section className="section-packages">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        <div className="packages-grid">
          {section.items.map((pkg, i) => (
            <div key={pkg.name} className={`package-card ${i === 1 ? "package-featured" : ""}`}>
              {i === 1 && <div className="package-badge">Most popular</div>}
              <h3 className="package-name">{pkg.name}</h3>
              <p className="package-price" style={{ color: theme.accent }}>{pkg.price}</p>
              <ul className="package-features">
                {pkg.features.map(f => (
                  <li key={f}>
                    <i className="ti ti-check" style={{ color: theme.accent }} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#booking-form" className="package-cta">Get started</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   SERVICES GRID
══════════════════════════════════════════════════════════ */
export function ServicesGrid({ section, theme }) {
  return (
    <section className="section-services">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        <div className="services-grid">
          {section.items.map(item => (
            <div key={item} className="service-chip">
              <i className="ti ti-circle-check" style={{ color: theme.accent }} aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   GALLERY
══════════════════════════════════════════════════════════ */
export function GallerySection({ section, event, theme }) {
  const imgs = GALLERY_IMAGES[event.id] || [];
  return (
    <section className="section-gallery" id="gallery">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        {imgs.length > 0 ? (
          <div className="gallery-grid">
            {imgs.map((src, i) => (
              <div key={i} className="gallery-item">
                <img src={src} alt={`${event.label} gallery ${i + 1}`} loading="lazy" />
                <div className="gallery-item-overlay" />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="gallery-placeholder">
                <i className="ti ti-photo" aria-hidden="true" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   TESTIMONIALS
══════════════════════════════════════════════════════════ */
const TESTIMONIALS = [
  { name: "Ananya & Rohan Mehta",  quote: "Every single detail was flawless. Our families still talk about it as the most beautiful wedding they've ever attended.", rating: 5 },
  { name: "Priya Menon",           quote: "Elora Eventos handled our corporate conference with absolute professionalism. Delivered beyond our expectations.", rating: 5 },
  { name: "Thomas & Susan George", quote: "They turned our backwater housewarming into something magical. Genuinely the best event experience we've ever had.", rating: 5 },
];

export function TestimonialsSection({ section, theme }) {
  return (
    <section className="section-testimonials">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        <div className="testimonials-grid">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="testimonial-card">
              <div className="testimonial-stars">{"★".repeat(t.rating)}</div>
              <p className="testimonial-quote">{t.quote}</p>
              <p className="testimonial-name" style={{ color: theme.accent }}>— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   BOOKING FORM
══════════════════════════════════════════════════════════ */
const FIELD_CONFIG = {
  name:        { label: "Full name",          type: "text",   placeholder: "Your name" },
  email:       { label: "Email address",      type: "email",  placeholder: "you@example.com" },
  phone:       { label: "Phone / WhatsApp",   type: "tel",    placeholder: "+91 98XXX XXXXX" },
  company:     { label: "Company name",       type: "text",   placeholder: "Your organisation" },
  organisation:{ label: "Organisation",       type: "text",   placeholder: "Club, association…" },
  date:        { label: "Event date",         type: "date",   placeholder: "" },
  dates:       { label: "Travel dates",       type: "text",   placeholder: "e.g. 14–18 March" },
  guests:      { label: "Guest count",        type: "number", placeholder: "Approx. guests" },
  crowd:       { label: "Expected crowd",     type: "number", placeholder: "Approx. attendees" },
  budget:      { label: "Approximate budget", type: "text",   placeholder: "e.g. ₹2–3 lakhs" },
  theme:       { label: "Theme preference",   type: "text",   placeholder: "e.g. Jungle, Princess…" },
  ageGroup:    { label: "Age group",          type: "text",   placeholder: "e.g. Kids, Teen, 50+" },
  venue:       { label: "Venue preference",   type: "text",   placeholder: "Home, hall, outdoor…" },
  occasion:    { label: "Occasion",           type: "text",   placeholder: "e.g. Anniversary…" },
  eventType:   { label: "Event type",         type: "text",   placeholder: "Conference, Launch…" },
  destination: { label: "Destination",        type: "text",   placeholder: "e.g. Alleppey, Munnar…" },
  message:     { label: "Tell us more",       type: "textarea", placeholder: "Any special requirements or questions…" },
};

export function BookingForm({ section, event, theme }) {
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState({});
  const handleChange = e => setValues(v => ({ ...v, [e.target.name]: e.target.value }));
  const handleSubmit = e => { e.preventDefault(); console.log({ eventType: event.id, ...values }); setSubmitted(true); };

  return (
    <section className="section-booking" id="booking-form">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        {submitted ? (
          <div className="booking-success" style={{ borderColor: `${theme.accent}33` }}>
            <i className="ti ti-circle-check" style={{ color: theme.accent, fontSize: 44 }} aria-hidden="true" />
            <h3>Enquiry received!</h3>
            <p>We'll get back to you within 24 hours.</p>
          </div>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <div className="booking-fields">
              {section.fields.map(key => {
                const cfg = FIELD_CONFIG[key] ?? { label: key, type: "text", placeholder: "" };
                return (
                  <div key={key} className={`field-group ${key === "message" ? "field-full" : ""}`}>
                    <label htmlFor={key}>{cfg.label}</label>
                    {cfg.type === "textarea" ? (
                      <textarea id={key} name={key} placeholder={cfg.placeholder} rows={4} value={values[key] ?? ""} onChange={handleChange} />
                    ) : (
                      <input id={key} name={key} type={cfg.type} placeholder={cfg.placeholder} value={values[key] ?? ""} onChange={handleChange} />
                    )}
                  </div>
                );
              })}
            </div>
            <button type="submit" className="booking-submit" style={{ background: theme.accent }}>
              Send enquiry
            </button>
            <p className="booking-note">We respond within 24 hours. No spam, ever.</p>
          </form>
        )}
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   VENUE SHOWCASE
══════════════════════════════════════════════════════════ */
const VENUE_IMAGES = {
  weddings:    ["https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=70","https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=600&q=70","https://images.unsplash.com/photo-1470506028280-a011f34309ae?w=600&q=70","https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=600&q=70"],
  corporate:   ["https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=70","https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=600&q=70","https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=70","https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=600&q=70"],
  destination: ["https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=70","https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=600&q=70","https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=70","https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=600&q=70"],
};
const VENUE_LABELS = {
  weddings:    ["Backwater resort","Temple courtyard","Beach property","Heritage hall"],
  corporate:   ["Convention centre","Hotel ballroom","Open amphitheatre","Offsite retreat"],
  destination: ["Alleppey houseboat","Munnar estate","Kovalam beach","Wayanad treehouse"],
};

export function VenueShowcase({ section, event, theme }) {
  const imgs = VENUE_IMAGES[event.id];
  const labels = VENUE_LABELS[event.id];
  return (
    <section className="section-venues">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        <p className="section-description">{section.description}</p>
        <div className="venue-grid" style={{ marginTop: "2rem" }}>
          {imgs ? imgs.map((src, i) => (
            <div key={i} className="venue-img-card">
              <img src={src} alt={labels?.[i] ?? `Venue ${i+1}`} loading="lazy" />
              {labels?.[i] && <div className="venue-img-label">{labels[i]}</div>}
            </div>
          )) : Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="venue-placeholder">
              <i className="ti ti-building" aria-hidden="true" style={{ color: theme.accent, opacity: 0.5 }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   LOGISTICS
══════════════════════════════════════════════════════════ */
export function LogisticsSection({ section, theme }) {
  return (
    <section className="section-logistics">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        <div className="logistics-list">
          {section.items.map(item => (
            <div key={item} className="logistics-item">
              <i className="ti ti-circle-check" style={{ color: theme.accent }} aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   THEMES (birthdays)
══════════════════════════════════════════════════════════ */
export function ThemesSection({ section, theme }) {
  const sample = ["Jungle safari","Princess","Bollywood retro","Hollywood glam","Superheroes","Underwater world","Space explorer","Enchanted forest","Old school","Neon nights"];
  return (
    <section className="section-themes">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        <p className="section-description">{section.description}</p>
        <div className="themes-grid" style={{ marginTop: "2rem" }}>
          {sample.map(t => (
            <div key={t} className="theme-chip">{t}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   DESTINATIONS
══════════════════════════════════════════════════════════ */
export function DestinationsSection({ section, theme }) {
  return (
    <section className="section-destinations">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        <div className="destinations-grid" style={{ marginTop: "2rem" }}>
          {section.items.map(dest => (
            <div key={dest.place} className="destination-card">
              <div className="destination-icon" style={{ color: theme.accent, borderColor: `${theme.accent}33`, background: `${theme.accent}0D` }}>
                <i className="ti ti-map-pin" aria-hidden="true" />
              </div>
              <h3 className="destination-name">{dest.place}</h3>
              <p className="destination-desc">{dest.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   ARTISTS
══════════════════════════════════════════════════════════ */
export function ArtistsSection({ section, theme }) {
  return (
    <section className="section-artists">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        <p className="section-description">{section.description}</p>
        <div className="artists-placeholder" style={{ marginTop: "2rem" }}>
          <i className="ti ti-music" aria-hidden="true" style={{ color: theme.accent }} />
          <p style={{ color: "var(--tx3)", fontSize: "13px" }}>Artist profiles will load here from your CMS</p>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   CLIENTS
══════════════════════════════════════════════════════════ */
export function ClientsSection({ section, theme }) {
  return (
    <section className="section-clients">
      <div className="content-inner">
        <SectionHeader heading={section.heading} theme={theme} />
        <p className="section-description">{section.description}</p>
        <div className="clients-logo-row" style={{ marginTop: "2rem" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="client-logo-placeholder" aria-label={`Client logo ${i+1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
