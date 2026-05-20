import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getEventById } from "../data/eventTypes";
import { getTheme } from "../styles/theme";

import {
  HeroSection,
  PackagesSection,
  ServicesGrid,
  GallerySection,
  TestimonialsSection,
  BookingForm,
  VenueShowcase,
  LogisticsSection,
  ThemesSection,
  DestinationsSection,
  ArtistsSection,
  ClientsSection,
} from "../components/sections/index.jsx";

const SECTION_RENDERERS = {
  "hero":           HeroSection,
  "packages":       PackagesSection,
  "services-grid":  ServicesGrid,
  "gallery":        GallerySection,
  "testimonials":   TestimonialsSection,
  "booking-form":   BookingForm,
  "venue-showcase": VenueShowcase,
  "logistics":      LogisticsSection,
  "themes":         ThemesSection,
  "destinations":   DestinationsSection,
  "artists":        ArtistsSection,
  "clients":        ClientsSection,
};

export default function EventDetailPage({ eventId }) {
  const navigate = useNavigate();
  const event = getEventById(eventId);

  useEffect(() => {
    if (!event) navigate("/404", { replace: true });
  }, [event, navigate]);

  if (!event) return null;

  const theme = getTheme(event.color);

  return (
    <div style={{ "--event-accent": theme.accent }}>
      {event.sections.map((section, index) => {
        const SectionComponent = SECTION_RENDERERS[section.type];
        if (!SectionComponent) return null;
        return (
          <SectionComponent
            key={`${section.type}-${index}`}
            section={section}
            event={event}
            theme={theme}
          />
        );
      })}
    </div>
  );
}