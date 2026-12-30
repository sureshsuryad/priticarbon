export type NavItem = { label: string; href: string; description?: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Corporate services", href: "/services/corporate-carbon-consulting", description: "Emissions assessment and carbon strategy" },
      { label: "Project development", href: "/services/carbon-project-development", description: "Feasibility and development support" },
      { label: "Industries", href: "/industries", description: "Carbon questions by sector" },
    ],
  },
  { label: "For buyers", href: "/buyers" },
  { label: "For suppliers", href: "/suppliers" },
  {
    label: "Carbon markets",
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
