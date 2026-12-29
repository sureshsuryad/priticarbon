export type NavItem = { label: string; href: string; description?: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Corporate Services", href: "/services/corporate-carbon-consulting", description: "Emissions assessment and carbon strategy" },
      { label: "Project Development", href: "/services/carbon-project-development", description: "Feasibility and development support" },
      { label: "Industries", href: "/industries", description: "Sectors we work with" },
    ],
  },
  { label: "For Buyers", href: "/buyers" },
  { label: "For Suppliers", href: "/suppliers" },
  {
    label: "Carbon Markets",
    href: "/carbon-markets",
    children: [
      { label: "Overview", href: "/carbon-markets", description: "How carbon markets work" },
      { label: "India", href: "/carbon-markets/india", description: "Carbon Credit Trading Scheme" },
      { label: "International", href: "/carbon-markets/international", description: "Voluntary markets and standards" },
    ],
  },
  { label: "Knowledge", href: "/knowledge" },
  { label: "About", href: "/about" },
];
