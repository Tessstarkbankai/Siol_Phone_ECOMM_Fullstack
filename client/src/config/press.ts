/**
 * Press & Media articles.
 * NOTE: the entries below are SAMPLE content — replace with real press reports
 * (or load from the backend) before going live.
 */
export interface PressArticle {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  image: string;
  source?: string;
  excerpt: string;
  body: string[];
}

export const PRESS_ARTICLES: PressArticle[] = [
  {
    slug: "siol-unveils-new-premium-smartphone-series",
    title: "SiOL unveils its new premium smartphone series",
    date: "2026-11-18",
    image: "/categories/premium-series.jpg",
    source: "SiOL Newsroom",
    excerpt:
      "The new premium series brings a refined design, an upgraded camera system and all-day battery life to SiOL's flagship line-up.",
    body: [
      "SiOL today announced its new premium smartphone series, the latest addition to the company's flagship line-up. The series focuses on a refined design, an upgraded camera system and all-day battery life.",
      "The devices will be available through SiOL's online store and authorized retail partners across India. Pricing and availability details will be shared closer to the sale date.",
      "Customers can find their nearest authorized store and service center on the SiOL Support page.",
    ],
  },
  {
    slug: "siol-expands-authorized-service-network",
    title: "SiOL expands its authorized service network across India",
    date: "2026-10-30",
    image: "/laptop-repair.jpg",
    source: "SiOL Newsroom",
    excerpt:
      "More authorized service centers are now open, making certified diagnostics and repairs easier to reach for SiOL customers.",
    body: [
      "SiOL has expanded its authorized service network, adding new service centers in major cities. The expansion makes certified diagnostics and repairs easier to reach for customers.",
      "Each authorized center uses genuine SiOL parts and trained technicians. Customers can locate a center and check its opening hours using the Service Center Locator on the SiOL Support page.",
    ],
  },
  {
    slug: "siol-tws-earbuds-coming-soon",
    title: "SiOL confirms TWS earbuds are coming soon",
    date: "2026-10-12",
    image: "/siol-earbuds-showcase.png",
    source: "SiOL Newsroom",
    excerpt:
      "SiOL is entering the audio category with its first true wireless earbuds, designed to pair seamlessly with SiOL smartphones.",
    body: [
      "SiOL has confirmed that its first true wireless (TWS) earbuds are on the way. The earbuds are designed to pair seamlessly with SiOL smartphones.",
      "Further details, including features, pricing and the launch date, will be announced soon.",
    ],
  },
  {
    slug: "siol-feature-phones-reach-more-customers",
    title: "SiOL feature phones reach more customers with long-lasting battery life",
    date: "2026-09-22",
    image: "/categories/feature-phone.jpg",
    source: "SiOL Newsroom",
    excerpt:
      "SiOL's feature phone range continues to grow, offering dependable calling and long battery life at an accessible price.",
    body: [
      "SiOL's feature phone range continues to grow, offering dependable calling and long battery life at an accessible price.",
      "The range is available through SiOL's distributor network. Businesses interested in distributing SiOL devices can apply through the Become a Distributor page.",
    ],
  },
  {
    slug: "siol-opens-distributor-programme",
    title: "SiOL opens its distributor programme to new partners",
    date: "2026-08-14",
    image: "/categories/shopping.jpg",
    source: "SiOL Newsroom",
    excerpt:
      "Retailers and distributors across India can now apply online to partner with SiOL.",
    body: [
      "SiOL has opened its distributor programme to new partners. Retailers and distributors across India can now apply online to partner with the brand.",
      "Applications are reviewed by the SiOL commercial team, who contact shortlisted partners directly.",
    ],
  },
  {
    slug: "siol-smartwatch-and-tablet-on-the-roadmap",
    title: "Smartwatch and tablet on the SiOL roadmap",
    date: "2026-07-05",
    image: "/categories/smartwatch.jpg",
    source: "SiOL Newsroom",
    excerpt:
      "SiOL shares a first look at the product categories it plans to enter next.",
    body: [
      "SiOL has shared a first look at the product categories it plans to enter next, including a smartwatch and a tablet.",
      "Both categories are marked as coming soon on the SiOL store. More information will follow as launch plans are confirmed.",
    ],
  },
];

export function formatPressDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
