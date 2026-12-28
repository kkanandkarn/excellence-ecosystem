export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; links: NavLink[] };

export const navGroups: NavGroup[] = [
  {
    label: "About",
    links: [
      { label: "About us", href: "/about" },
      { label: "Vision and mission", href: "/about/vision-mission" },
      { label: "Meet B.D. Sharma", href: "/about/bd-sharma" },
      { label: "Meet Ms. Priya", href: "/about/priya" },
    ],
  },
  {
    label: "Philosophy",
    links: [
      { label: "Our philosophy", href: "/philosophy" },
      { label: "One Pillar at a Time", href: "/one-pillar-at-a-time" },
      { label: "The Rarest of the Rare", href: "/philosophy/rarest-of-the-rare" },
      { label: "Strength and Growth Pillars", href: "/philosophy/strength-and-growth" },
      { label: "The Multiplier Effect", href: "/philosophy/multiplier-effect" },
      { label: "The E.E.E. Framework", href: "/philosophy/eee-framework" },
      { label: "The Practice Principle", href: "/philosophy/practice-principle" },
    ],
  },
  {
    label: "Four Dimensions",
    links: [
      { label: "All four dimensions", href: "/dimensions" },
      { label: "Health", href: "/dimensions/health" },
      { label: "Wealth", href: "/dimensions/wealth" },
      { label: "Relationships", href: "/dimensions/relationships" },
      { label: "Gratitude", href: "/dimensions/gratitude" },
    ],
  },
  {
    label: "Individuals",
    links: [
      { label: "Personal transformation", href: "/personal-transformation" },
      { label: "Discover your priority", href: "/discover-your-priority" },
      { label: "Hour of Power", href: "/hour-of-power" },
      { label: "Graphology and Graphotherapy", href: "/graphology" },
      { label: "Signature Astrology", href: "/signature-astrology" },
      { label: "Signature consultation", href: "/signature-astrology/consultation" },
    ],
  },
  {
    label: "Schools",
    links: [
      { label: "Schools and child development", href: "/schools" },
      { label: "School management", href: "/schools/management" },
      { label: "Teacher development", href: "/schools/teachers" },
      { label: "Parent awareness", href: "/schools/parents" },
      { label: "Children's handwriting", href: "/schools/handwriting" },
    ],
  },
  {
    label: "Corporate",
    links: [
      { label: "Corporate solutions", href: "/corporate" },
      { label: "HR and employee development", href: "/corporate/hr-employee-development" },
      { label: "Graphology workshops", href: "/corporate/graphology-workshops" },
      { label: "Graphotherapy-based practice", href: "/graphotherapy" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Articles", href: "/resources" },
      { label: "Community and social impact", href: "/community" },
      { label: "Events and workshops", href: "/events" },
      { label: "Video gallery", href: "/videos" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms and conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];
