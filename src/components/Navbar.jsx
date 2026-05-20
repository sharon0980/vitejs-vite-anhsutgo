import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { EVENT_TYPES } from "../data/eventTypes";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <nav className="navbar" style={scrolled ? { background: "rgba(5,5,5,0.97)" } : {}}>
      <Link to="/" className="navbar-brand">
        <span className="brand-name">Elora <span>Eventos</span></span>
        <span className="brand-tagline">Event Management · Kerala</span>
      </Link>

      <ul className="nav-links">
        <li><NavLink to="/">Home</NavLink></li>
        <li
          className="has-dropdown"
          onMouseEnter={() => setEventsOpen(true)}
          onMouseLeave={() => setEventsOpen(false)}
        >
          <NavLink to="/events" className={location.pathname.startsWith("/events") ? "active" : ""}>
            Events <span className="chevron">▾</span>
          </NavLink>
          {eventsOpen && (
            <ul className="dropdown">
              <li><Link to="/events" onClick={() => setEventsOpen(false)}>All events</Link></li>
              {EVENT_TYPES.map(e => (
                <li key={e.id}>
                  <Link to={`/events/${e.id}`} onClick={() => setEventsOpen(false)}>{e.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </li>
        <li><NavLink to="/contact" className="nav-cta">Get a quote</NavLink></li>
      </ul>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span /><span /><span />
      </button>

      {menuOpen && (
        <div className="mobile-menu">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/events">All events</NavLink>
          {EVENT_TYPES.map(e => (
            <NavLink key={e.id} to={`/events/${e.id}`} className="mobile-sub-link">{e.label}</NavLink>
          ))}
          <NavLink to="/contact">Get a quote</NavLink>
        </div>
      )}
    </nav>
  );
}
