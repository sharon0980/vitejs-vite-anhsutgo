import { useState } from "react";
import { Link } from "react-router-dom";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const handleSubmit = e => { e.preventDefault(); setSent(true); };

  return (
    <div className="page-wrapper">
      <section className="page-header">
        <p className="page-label">Reach out</p>
        <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(36px,5vw,58px)", fontWeight:300 }}>
          Let's plan together
        </h1>
        <p className="page-sub">
          Based in Ernakulam, Kerala. We respond within 24 hours and serve events across South India.
        </p>
      </section>

      <div className="content-section" style={{ paddingTop: "2rem" }}>
        <div className="contact-grid">
          <div className="contact-info">
            {[
              { icon: "ti-phone", label: "Phone / WhatsApp", value: "+91 98XXX XXXXX" },
              { icon: "ti-mail",  label: "Email",            value: "hello@eloraeventos.com" },
              { icon: "ti-map-pin", label: "Based in",       value: "Ernakulam, Kerala" },
              { icon: "ti-clock", label: "Response time",    value: "Within 24 hours" },
            ].map(d => (
              <div key={d.label} className="contact-detail">
                <i className={`ti ${d.icon}`} style={{ color: "var(--gold)", fontSize: 20, marginTop: 2 }} aria-hidden="true" />
                <div>
                  <p className="contact-detail-label">{d.label}</p>
                  <p className="contact-detail-value">{d.value}</p>
                </div>
              </div>
            ))}
          </div>

          {sent ? (
            <div className="booking-success" style={{ borderColor: "rgba(201,168,76,0.2)" }}>
              <i className="ti ti-circle-check" style={{ color: "var(--gold)", fontSize: 44 }} aria-hidden="true" />
              <h3>Message sent!</h3>
              <p>We'll get back to you within 24 hours.</p>
              <Link to="/" style={{ color: "var(--gold)", fontSize: 13, marginTop: "0.5rem" }}>Back to home</Link>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <div className="booking-fields">
                {[
                  { key:"name",  label:"Name",    type:"text",  ph:"Your name" },
                  { key:"email", label:"Email",   type:"email", ph:"you@example.com" },
                  { key:"phone", label:"Phone",   type:"tel",   ph:"+91 98XXX XXXXX" },
                  { key:"event", label:"Event type", type:"text", ph:"e.g. Wedding, Corporate…" },
                ].map(({ key, label, type, ph }) => (
                  <div key={key} className="field-group">
                    <label htmlFor={key}>{label}</label>
                    <input id={key} name={key} type={type} placeholder={ph} />
                  </div>
                ))}
                <div className="field-group field-full">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={5} placeholder="Tell us about your event, date, location, and any special requirements…" />
                </div>
              </div>
              <button type="submit" className="booking-submit" style={{ background: "var(--gold)" }}>
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
