/** Site-wide constants: navigation and contact details, matching the current ecct-cancer.com. */

const WP_UPLOADS = "https://ecct-cancer.com/wp-content/uploads";

/** Media still lives on the WordPress install during migration. */
export const wpMedia = (path: string) => `${WP_UPLOADS}/${path}`;

export const site = {
  name: "ECCT Cancer",
  tagline: "Advanced Electro-Capacitive Cancer Therapy",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ecct-cancer.com",
  logo: wpMedia("2023/12/logo-Png.png"),
  catalog: wpMedia("2026/08/Catalog_ECCT-1.pdf"),
  facebookGroup: "https://www.facebook.com/groups/452202950721562",
  email: "ecct-cancer@getintouch.zohodesk.in",
  address: "30 N Gould St STE R, Sheridan, WY 82801",
} as const;

export type NavLink = { label: string; href: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [{ label: "Our Collaborations", href: "/collaborations" }],
  },
  { label: "Understanding ECCT", href: "/understanding-ecct" },
  { label: "Application of ECCT", href: "/application-of-ecct" },
  {
    label: "Research & Insights Hub",
    children: [
      { label: "ECCT: Outperform the Competition", href: "/ecct-outperform-the-competition" },
      { label: "Articles / Blogs", href: "/articles-blogs" },
      { label: "Videos", href: "/videos" },
    ],
  },
  {
    label: "Patient Resources",
    children: [
      { label: "Guides and Resources", href: "/gudies-and-resources" },
      { label: "Testimonials", href: "/testimonials" },
    ],
  },
  { label: "Contact Us", href: "/contact-us" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "About",
    links: [
      { label: "Collaboration", href: "/collaborations" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Cancellation & Refund Policy", href: "/cancellation-and-refund-policy" },
      { label: "Shipping and Delivery", href: "/shipping-and-delivery" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
  {
    title: "Product Research",
    links: [
      { label: "Understanding ECCT", href: "/understanding-ecct" },
      { label: "Application of ECCT", href: "/application-of-ecct" },
      { label: "ECCT: Outperform the Competition", href: "/ecct-outperform-the-competition" },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
  {
    title: "Content",
    links: [
      { label: "Blogs", href: "/articles-blogs" },
      { label: "Videos", href: "/videos" },
      { label: "Guides & Resources", href: "/gudies-and-resources" },
      { label: "Press & Media", href: "/press-and-media" },
      { label: "Events & Webinars", href: "/events-webinars" },
    ],
  },
];
