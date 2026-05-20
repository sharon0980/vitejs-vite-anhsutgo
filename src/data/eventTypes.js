/**
 * eventTypes.js
 * ─────────────
 * Single source of truth for all event types on the site.
 *
 * HOW TO ADD A NEW EVENT TYPE:
 *   1. Add a new object to the EVENT_TYPES array below.
 *   2. That's it. The routing, nav, event grid, and detail pages
 *      all read from this array automatically.
 *
 * HOW TO ADD A NEW SECTION TO AN EXISTING EVENT PAGE:
 *   1. Push a new object into that event's `sections` array.
 *   2. Sections render in order — no other files need updating.
 */

export const EVENT_TYPES = [
  {
    id: "weddings",
    label: "Weddings",
    tagline: "Full-service wedding planning across Kerala",
    icon: "heart",
    color: "pink",          // maps to theme in styles/theme.js
    heroImage: "/images/weddings-hero.jpg",
    tags: ["Traditional", "Destination", "Indoor", "Outdoor", "Beach"],
    sections: [
      {
        type: "hero",
        heading: "Your perfect Kerala wedding",
        subheading: "From intimate ceremonies to grand celebrations, we handle every detail.",
      },
      {
        type: "packages",
        heading: "Our packages",
        items: [
          { name: "Bliss", price: "Starting ₹1.5L", features: ["Decor", "Catering", "Photography"] },
          { name: "Grand", price: "Starting ₹3.5L", features: ["All in Bliss", "Music", "Flowers", "Invitations"] },
          { name: "Royal", price: "Custom quote",   features: ["All in Grand", "Venue", "Honeymoon planning", "Dedicated coordinator"] },
        ],
      },
      {
        type: "services-grid",
        heading: "What we handle",
        items: ["Decor & floral", "Catering & sadya", "Photography & video", "Music & entertainment", "Bridal makeup", "Invitation design"],
      },
      {
        type: "venue-showcase",
        heading: "Partner venues",
        description: "Backwaters, hill resorts, beach properties, churches, temples, and banquet halls across Kerala.",
      },
      {
        type: "gallery",
        heading: "Our weddings",
        description: "A glimpse of celebrations we've had the honour of creating.",
      },
      {
        type: "testimonials",
        heading: "What couples say",
      },
      {
        type: "booking-form",
        heading: "Start planning your day",
        fields: ["name", "email", "phone", "date", "guests", "budget", "message"],
      },
    ],
  },

  {
    id: "corporate",
    label: "Corporate events",
    tagline: "Conferences, launches, offsites and award nights",
    icon: "briefcase",
    color: "blue",
    heroImage: "/images/corporate-hero.jpg",
    tags: ["Conference", "Product launch", "Team outing", "Award night", "Seminar"],
    sections: [
      {
        type: "hero",
        heading: "Events that mean business",
        subheading: "Professional, seamless corporate event management in Kerala and beyond.",
      },
      {
        type: "services-grid",
        heading: "Event formats",
        items: ["Conferences & summits", "Product launches", "Team outings", "Award ceremonies", "Seminars & workshops", "Annual day"],
      },
      {
        type: "logistics",
        heading: "What we manage",
        items: ["AV & stage setup", "Seating & floor plans", "F&B & catering", "Brand collateral", "Guest transport", "Live streaming"],
      },
      {
        type: "clients",
        heading: "Companies we've served",
        description: "Trusted by enterprises, startups, and public sector organisations across South India.",
      },
      {
        type: "venue-showcase",
        heading: "Venue options",
        description: "Convention centres, hotel ballrooms, open-air amphitheatres, and offsite retreats.",
      },
      {
        type: "gallery",
        heading: "Past events",
      },
      {
        type: "booking-form",
        heading: "Request a quote",
        fields: ["company", "name", "email", "phone", "eventType", "date", "guests", "budget", "message"],
      },
    ],
  },

  {
    id: "birthdays",
    label: "Birthdays",
    tagline: "Milestone birthday celebrations for every age",
    icon: "cake",
    color: "amber",
    heroImage: "/images/birthdays-hero.jpg",
    tags: ["Kids party", "Sweet 16", "50th milestone", "Surprise party", "Themed"],
    sections: [
      {
        type: "hero",
        heading: "Make it a birthday to remember",
        subheading: "From balloon-filled kids parties to glamorous milestone celebrations.",
      },
      {
        type: "themes",
        heading: "Browse themes",
        description: "Jungle safari, princess, Bollywood, retro, Hollywood, superheroes, and more.",
      },
      {
        type: "services-grid",
        heading: "Add-ons",
        items: ["Custom cake", "Balloon art", "Photo booth", "Entertainer / DJ", "Return gifts", "Videography"],
      },
      {
        type: "venue-showcase",
        heading: "Venue types",
        description: "Home setups, banquet halls, rooftop terraces, and resort lawns.",
      },
      {
        type: "gallery",
        heading: "Past parties",
      },
      {
        type: "booking-form",
        heading: "Book your party",
        fields: ["name", "email", "phone", "ageGroup", "theme", "date", "guests", "venue", "message"],
      },
    ],
  },

  {
    id: "cultural",
    label: "Cultural events",
    tagline: "Onam, Vishu, classical arts and community celebrations",
    icon: "masks-theater",
    color: "teal",
    heroImage: "/images/cultural-hero.jpg",
    tags: ["Onam", "Vishu", "Dance show", "Music concert", "Fest"],
    sections: [
      {
        type: "hero",
        heading: "Celebrate Kerala's rich culture",
        subheading: "Authentic, beautifully organised cultural events rooted in tradition.",
      },
      {
        type: "services-grid",
        heading: "Event types",
        items: ["Onam & Vishu celebrations", "Pookkalam contests", "Sadya arrangements", "Classical dance shows", "Music concerts", "Community fests"],
      },
      {
        type: "artists",
        heading: "Our artist network",
        description: "Empanelled classical dancers, Carnatic musicians, folk artists, and percussionists.",
      },
      {
        type: "logistics",
        heading: "Production & decor",
        items: ["Traditional stage setup", "Lighting design", "Floral & pookkalam decor", "PA system", "Live recording", "Catering & sadya"],
      },
      {
        type: "gallery",
        heading: "Past celebrations",
      },
      {
        type: "testimonials",
        heading: "What communities say",
      },
      {
        type: "booking-form",
        heading: "Plan your event",
        fields: ["name", "email", "phone", "organisation", "eventType", "date", "crowd", "venue", "message"],
      },
    ],
  },

  {
    id: "social",
    label: "Social gatherings",
    tagline: "Housewarmings, reunions, anniversaries and get-togethers",
    icon: "users",
    color: "purple",
    heroImage: "/images/social-hero.jpg",
    tags: ["Housewarming", "Reunion", "Anniversary", "Engagement", "Retirement"],
    sections: [
      {
        type: "hero",
        heading: "Bring people together",
        subheading: "Warm, personal gatherings — big or small — planned with care.",
      },
      {
        type: "services-grid",
        heading: "Occasions we plan",
        items: ["Housewarming", "Family reunion", "Wedding anniversary", "Engagement party", "Retirement celebration", "Baby shower"],
      },
      {
        type: "packages",
        heading: "Gathering sizes",
        items: [
          { name: "Intimate",  price: "Up to 50 guests",  features: ["Decor", "F&B coordination", "Music"] },
          { name: "Social",    price: "50–150 guests",    features: ["All in Intimate", "Photography", "Invitations"] },
          { name: "Grand",     price: "150+ guests",      features: ["All in Social", "Full venue management", "Dedicated team"] },
        ],
      },
      {
        type: "gallery",
        heading: "Moments we've created",
      },
      {
        type: "booking-form",
        heading: "Tell us about your occasion",
        fields: ["name", "email", "phone", "occasion", "date", "guests", "venue", "message"],
      },
    ],
  },

  {
    id: "destination",
    label: "Destination events",
    tagline: "Kerala backwaters, hill stations and beach celebrations",
    icon: "map-pin",
    color: "coral",
    heroImage: "/images/destination-hero.jpg",
    tags: ["Backwaters", "Munnar", "Kovalam", "Alleppey", "Wayanad"],
    sections: [
      {
        type: "hero",
        heading: "Events in God's Own Country",
        subheading: "Unforgettable celebrations set against Kerala's most breathtaking backdrops.",
      },
      {
        type: "destinations",
        heading: "Where we work",
        items: [
          { place: "Alleppey",  description: "Houseboat receptions and backwater ceremonies" },
          { place: "Munnar",    description: "Tea estate events and misty hill weddings" },
          { place: "Kovalam",   description: "Beach parties, bonfires, and sunrise ceremonies" },
          { place: "Wayanad",   description: "Jungle retreats and treehouse celebrations" },
          { place: "Kumarakom", description: "Lakeside events and resort celebrations" },
        ],
      },
      {
        type: "services-grid",
        heading: "We handle",
        items: ["Travel & transport", "Partnered stay", "Beach/forest permits", "Local vendor network", "Event decor", "Catering & cuisine"],
      },
      {
        type: "venue-showcase",
        heading: "Stays & venues",
        description: "Houseboats, heritage resorts, treehouses, beach properties — curated and partner-vetted.",
      },
      {
        type: "gallery",
        heading: "Destination moments",
      },
      {
        type: "booking-form",
        heading: "Plan your destination event",
        fields: ["name", "email", "phone", "destination", "eventType", "dates", "guests", "message"],
      },
    ],
  },
];

export const getEventById = (id) => EVENT_TYPES.find((e) => e.id === id) ?? null;
