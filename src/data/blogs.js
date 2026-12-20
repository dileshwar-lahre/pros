export const BLOG_POSTS = [
  {
    slug: "how-diamond-grinding-prevents-epoxy-peeling",
    title: "Why Diamond Grinding Is Mandatory Before Epoxy Coatings",
    excerpt:
      "Acid etching isn't enough in Houston humidity. See how mechanical prep locks epoxy into concrete.",
    category: "Surface Prep",
    readTime: "4 min read",
    date: "Dec 2026",
    image: "/images/heroimg/Residential%20Epoxy.jpg",
    sections: [
      {
        heading: "Why Concrete Slabs Reject Weak Prep",
        body: "Houston concrete slabs often carry sealers, curing compounds, and moisture vapor. Coating over an unprofiled surface leads to hot-tire lifting and edge peeling within months.",
      },
      {
        heading: "What Diamond Grinding Actually Does",
        body: "Industrial planetary grinders open the top pores of the slab and create a uniform anchor profile while vacuum shrouds capture dust on the spot.",
      },
      {
        heading: "Crack & Spall Repair Before Priming",
        body: "Hairline cracks and pitting are chased and filled with flexible polyurea or epoxy menders so the finished coat reads flat and continuous.",
      },
    ],
  },
  {
    slug: "flake-vs-metallic-epoxy-for-houston-garages",
    title: "Flake vs. Metallic Epoxy: Which Garage Floor Fits Better?",
    excerpt:
      "Compare grip, hiding power, and visual depth before committing your 2-car or 3-car garage.",
    category: "Garage Floors",
    readTime: "5 min read",
    date: "Dec 2026",
    image: "/images/heroimg/Garage%20Floor%20Coatings.jpg",
    sections: [
      {
        heading: "Full-Broadcast Flake Systems",
        body: "Vinyl flake blends add natural slip resistance and mask minor slab imperfections, making them a top pick for daily drivers, tools, and active families.",
      },
      {
        heading: "Metallic Epoxy Finishes",
        body: "Pigmented resin layers create deep, flowing marble movement and high light reflection — ideal for show garages, car collections, and studios.",
      },
      {
        heading: "Choosing the Right Topcoat",
        body: "Pair either base with a chemical-resistant clear topcoat so oil drips, brake fluid, and hot tires wipe up cleanly.",
      },
    ],
  },
  {
    slug: "commercial-epoxy-flooring-downtime-guide",
    title: "Planning Commercial Epoxy Without Shutting Down Operations",
    excerpt:
      "How retail stores, clinics, and showrooms schedule phased installations across Houston.",
    category: "Commercial",
    readTime: "4 min read",
    date: "Nov 2026",
    image: "/images/heroimg/Commercial%20Epoxy.jpg",
    sections: [
      {
        heading: "Zone-by-Zone Scheduling",
        body: "High-traffic spaces don't always need a total freeze. Staging prep and coatings by aisle or bay keeps essential operations moving.",
      },
      {
        heading: "Safety & Traction Standards",
        body: "Commercial topcoats can be tuned with aluminum oxide or fine aggregate so lobbies and walkways stay safe during wet weather.",
      },
    ],
  },
  {
    slug: "industrial-epoxy-for-warehouses-and-workshops",
    title: "Industrial Epoxy Specs: Forklifts, Solvents & Impact Zones",
    excerpt:
      "What separates a residential floor from a warehouse or fabrication slab under heavy loads.",
    category: "Industrial",
    readTime: "6 min read",
    date: "Nov 2026",
    image: "/images/heroimg/Industrial%20Epoxy.jpg",
    sections: [
      {
        heading: "Mil Thickness & Resin Chemistry",
        body: "Heavy pallet jacks, steel casters, and chemical spills demand higher-build systems rather than thin paint-grade coatings.",
      },
      {
        heading: "Line Striping & Safety Zones",
        body: "Integrated walkway lanes, loading boundaries, and hazard markings stay crisp without tape edges lifting under traffic.",
      },
    ],
  },
  {
    slug: "custom-metallic-epoxy-design-ideas",
    title: "Custom Epoxy Design Ideas for Showrooms & Feature Spaces",
    excerpt:
      "Color pairing, satin vs. high-gloss clarity, and lighting tips for statement floors.",
    category: "Custom Designs",
    readTime: "4 min read",
    date: "Oct 2026",
    image: "/images/heroimg/Custom%20Epoxy%20Designs.png",
    sections: [
      {
        heading: "Lighting Shapes the Pigment",
        body: "Warm LEDs bring out bronze and copper tones, while neutral daylight keeps charcoal, slate, and silver blends crisp.",
      },
      {
        heading: "Protecting Custom Depth",
        body: "UV-stable clearcoats guard against yellowing and micro-scratches so custom pours keep their depth over time.",
      },
    ],
  },
];

export function getBlogBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}