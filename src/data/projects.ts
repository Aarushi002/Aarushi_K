export type ProjectCategory =
  | "MERN Stack"
  | "Shopify"
  | "WordPress & WooCommerce";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tags: string[];
  href: string;
  featured?: boolean;
}

export const projectCategories: ProjectCategory[] = [
  "MERN Stack",
  "Shopify",
  "WordPress & WooCommerce",
];

export const projects: Project[] = [
  {
    id: "neelgeru-store",
    title: "Neel & Geru",
    category: "MERN Stack",
    description:
      "Store for hand block printed textiles from Rajasthan, with PayU payments, GST invoices and made-to-order dispatch dates.",
    tags: ["MERN", "E-commerce", "Payments"],
    href: "https://neelgeru-store.onrender.com/",
  },
  {
    id: "hotel-solenne",
    title: "Hotel Solenne",
    category: "MERN Stack",
    description:
      "Luxury hotel site built around a real-time 3D model: walk the suites and lounges, switch between day and night, then request a stay.",
    tags: ["React", "Three.js", "3D"],
    href: "https://aarushi002.github.io/hotel-solenne-3d/",
  },
  {
    id: "offshore-company-reg",
    featured: true,
    title: "Offshore Company Reg",
    category: "MERN Stack",
    description:
      "Site and client flows for setting up an offshore company: registration, banking and the forms that go with them.",
    tags: ["MERN", "Forms", "Dashboard"],
    href: "https://www.offshorecompanyreg.com/",
  },
  {
    id: "love-cuba",
    title: "Love Cuba",
    category: "MERN Stack",
    description:
      "Travel site for Cuba holidays, with photo-led pages and sample itineraries.",
    tags: ["Travel", "Content", "UI"],
    href: "https://share.google/mQrUBNa9fktu82zax",
  },
  {
    id: "gammaflow-capital",
    featured: true,
    title: "GammaFlow Capital",
    category: "MERN Stack",
    description:
      "Website for an investment firm, laid out so the numbers are easy to read.",
    tags: ["Finance", "Dashboard", "APIs"],
    href: "https://www.gammaflowcapital.com/",
  },
  {
    id: "linnet-atelier",
    title: "Linnet Atelier",
    category: "MERN Stack",
    description:
      "Made-to-order personalised jewellery store where customers pick the metal, the stone and the words to engrave.",
    tags: ["MERN", "E-commerce", "Personalisation"],
    href: "https://linnet-atelier.vercel.app/",
  },
  {
    id: "cafeholic",
    title: "Cafeholic",
    category: "MERN Stack",
    description:
      "Menu and ordering app for a college cafeteria.",
    tags: ["Ordering", "MERN", "UX"],
    href: "https://cafe-holic-alpha.vercel.app/",
  },
  {
    id: "snoot-club",
    title: "Snoot Club",
    category: "MERN Stack",
    description:
      "Site for a dog grooming studio in East Austin, with prices sorted by dog size and online appointment requests.",
    tags: ["MERN", "Bookings", "Small business"],
    href: "https://snoot-club-orpin.vercel.app/",
  },
  {
    id: "skillswap-hub",
    title: "SkillSwap Hub",
    category: "MERN Stack",
    description:
      "Platform where people swap skills: learners find mentors and set up profiles.",
    tags: ["Community", "Auth", "MongoDB"],
    href: "https://skill-swap-frontend-gray.vercel.app/",
  },
  {
    id: "selvedge-boutique",
    title: "Selvedge",
    category: "MERN Stack",
    description:
      "Site for a small clothing boutique: the collection, the story behind each fabric and booking a visit.",
    tags: ["MERN", "Boutique", "Catalog"],
    href: "https://selvedge-boutique.vercel.app/",
  },
  {
    id: "pure-femm",
    featured: true,
    title: "Pure Femm",
    category: "Shopify",
    description:
      "Custom Shopify store where each product page tells part of the brand story.",
    tags: ["Shopify", "Liquid", "Brand"],
    href: "https://purefemm.com/",
  },
  {
    id: "deluxy",
    title: "Deluxy",
    category: "Shopify",
    description:
      "Shopify store for an Italian e-commerce brand, built to keep checkout simple.",
    tags: ["Shopify", "UI", "Performance"],
    href: "https://deluxy.it/",
  },
  {
    id: "gomi-design",
    title: "Gomi Design",
    category: "Shopify",
    description:
      "Shopify store for a product design studio, built around big product galleries.",
    tags: ["Shopify", "Product", "Motion"],
    href: "https://gomi.design/",
  },
  {
    id: "lighting-n-beyond",
    title: "Lighting N Beyond",
    category: "Shopify",
    description:
      "Shopify store for lighting and home decor, with clear categories.",
    tags: ["Shopify", "Catalog", "SEO"],
    href: "https://lightingnbeyond.com/",
  },
  {
    id: "gearhub-eu",
    title: "GearHub EU",
    category: "Shopify",
    description:
      "Shopify store selling across Europe, with localised content and shipping info.",
    tags: ["Shopify", "EU", "Checkout"],
    href: "https://www.gearhub.eu/en-nl",
  },
  {
    id: "trafficwerk",
    title: "Trafficwerk",
    category: "WordPress & WooCommerce",
    description:
      "WordPress site for a German performance marketing agency.",
    tags: ["WordPress", "Marketing", "Speed"],
    href: "https://temp.trafficwerk.de/",
  },
  {
    id: "influential-consultant",
    title: "The Influential Consultant",
    category: "WordPress & WooCommerce",
    description:
      "WordPress site for a consulting and coaching business.",
    tags: ["WordPress", "Coaching", "CMS"],
    href: "https://theinfluentialconsultant.co.uk/",
  },
  {
    id: "vivekananda-hospital",
    featured: true,
    title: "Vivekananda Hospital",
    category: "WordPress & WooCommerce",
    description:
      "WordPress site for a hospital: departments, doctors and how to book.",
    tags: ["Healthcare", "WordPress", "Accessibility"],
    href: "https://vivekanandahospital.in/",
  },
  {
    id: "lyka-furniture",
    title: "Lyka Furniture",
    category: "WordPress & WooCommerce",
    description:
      "WooCommerce furniture shop with product sizes and room photos.",
    tags: ["WooCommerce", "Catalog", "Interior"],
    href: "https://lykafurniture.com/",
  },
  {
    id: "brockerhoff-llc",
    title: "Brockerhoff LLC",
    category: "WordPress & WooCommerce",
    description:
      "WordPress site for a professional services firm.",
    tags: ["WordPress", "Corporate", "Brand"],
    href: "https://brockerhoffllc.com/",
  },
  {
    id: "chill-bar-delivery",
    title: "Chill Bar Delivery",
    category: "WordPress & WooCommerce",
    description:
      "WooCommerce ordering site for a food and drinks delivery business.",
    tags: ["WooCommerce", "Food", "Checkout"],
    href: "https://chillbardelivery.com/",
  },
];
