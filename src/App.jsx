/**
 * App.jsx
 * ───────
 * Root application. React Router is configured here.
 *
 * Routes are auto-generated from EVENT_TYPES — adding a new
 * event type automatically creates its route. No manual wiring needed.
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { EVENT_TYPES } from "./data/eventTypes";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import EventDetailPage from "./pages/EventDetailPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          {/* Static pages */}
          <Route path="/"         element={<HomePage />} />
          <Route path="/events"   element={<EventsPage />} />
          <Route path="/contact"  element={<ContactPage />} />

          {/*
           * Dynamic event type routes — auto-generated from EVENT_TYPES.
           * e.g. /events/weddings, /events/corporate, /events/birthdays …
           *
           * To add a new event type, add it to src/data/eventTypes.js.
           * This route block requires zero changes.
           */}
          {EVENT_TYPES.map((event) => (
            <Route
              key={event.id}
              path={`/events/${event.id}`}
              element={<EventDetailPage eventId={event.id} />}
            />
          ))}

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}
