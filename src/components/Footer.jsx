import { Link } from "react-router-dom";
import { EVENT_TYPES } from "../data/eventTypes";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <p className="footer-brand-name">Elora <span>Eventos</span></p>
            <p className="footer-brand-tagline">Event Management · Kerala</p>
            <p className="footer-copy">
              Crafting unforgettable experiences across God's Own Country.
              Every celebration, perfectly planned.
            </p>
          </div>
          <div className="footer-nav">
            <p className="footer-nav-heading">Events</p>
            <ul>
              {EVENT_TYPES.map(e => (
                <li key={e.id}><Link to={`/events/${e.id}`}>{e.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-nav">
            <p className="footer-nav-heading">Contact</p>
            <ul>
              <li><a href="tel:+919800000000">+91 98XXX XXXXX</a></li>
              <li><a href="mailto:hello@eloraeventos.com">hello@eloraeventos.com</a></li>
              <li>Ernakulam, Kerala</li>
              <li style={{ marginTop: "0.5rem" }}>
                <a href="https://wa.me/919800000000" style={{ color: "var(--gold)" }}>
                  WhatsApp us ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} <span className="footer-bottom-gold">Elora Eventos</span>. All rights reserved.</p>
          <p>Designed with care in Kerala</p>
        </div>
      </div>
    </footer>
  );
}
