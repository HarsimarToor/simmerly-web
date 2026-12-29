// Everything brand-specific lives here, so the final agency name and
// links can be swapped in without touching the components.
export const site = {
  name: "Simmerly Web",
  shortName: "Simmerly",
  tagline: "Websites for Davao businesses",
  description:
    "We design and build fast, mobile-first websites for Davao City cafes, dental clinics and clothing brands, then keep them running for you every month.",
  // On Vercel this becomes the project's production address automatically
  // (the *.vercel.app URL now, simmerlyweb.com once that domain is added).
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://simmerlyweb.com",
  city: "Davao City, Philippines",
  // Handles are @simmerlyweb; the m.me link works once the Facebook page exists.
  messenger: "https://m.me/61597447634403",
  facebook: "https://www.facebook.com/profile.php?id=61597447634403",
  instagram: "https://instagram.com/simmerlyweb",
  founderPortfolio: "https://simar-portfolio-resume.vercel.app/",
  email: "simmerlyweb@gmail.com"
};

export const demos = [
  {
    slug: "healthy-smiles",
    name: "Healthy Smiles Dental Clinic",
    niche: "Dental clinic",
    blurb: "Services with starting prices, dentist profiles and an appointment request form.",
    url: "https://healthy-smiles-demo.vercel.app",
    image: "/work/healthy-smiles.webp",
    features: ["Services with prices", "Dentist profiles", "Appointment form", "HMO list"],
    theme: { bg: "oklch(0.965 0.03 190)", accent: "oklch(0.55 0.1 190)", text: "oklch(0.16 0.035 262)", muted: "oklch(0.36 0.055 262)", chip: "oklch(1 0 0 / 0.7)", dark: false },
  },
  {
    slug: "coffee-and-cakes",
    name: "Coffee and Cakes",
    niche: "Cafe",
    blurb: "A cozy menu with prices, an Open now badge, directions and table reservations.",
    url: "https://coffee-and-cakes-demo.vercel.app",
    image: "/work/coffee-and-cakes.webp",
    features: ["Menu with prices", "Open now badge", "Directions", "Table reservations"],
    theme: { bg: "oklch(0.945 0.03 70)", accent: "oklch(0.45 0.08 55)", text: "oklch(0.22 0.03 55)", muted: "oklch(0.4 0.04 55)", chip: "oklch(1 0 0 / 0.6)", dark: false },
  },
  {
    slug: "lost-and-found-co",
    name: "Lost and Found Co.",
    niche: "Clothing brand",
    blurb: "A streetwear shop with categories, size guide, cart and GCash or Maya ordering.",
    url: "https://lost-and-found-co-demo.vercel.app",
    image: "/work/lost-and-found-co.webp",
    features: ["Shop by category", "Size guide", "Cart and checkout", "GCash and Maya"],
    theme: { bg: "oklch(0.18 0.01 125)", accent: "oklch(0.9 0.19 125)", text: "oklch(0.97 0.01 125)", muted: "oklch(0.78 0.02 125)", chip: "oklch(1 0 0 / 0.08)", dark: true },
  },
] as const;

// Signature 3D builds: scroll-driven, made around one client's idea.
// No fixed price on purpose: each is quoted case by case after a free call.
export const signatureDemos = [
  {
    slug: "tagay",
    name: "Tagay",
    niche: "Cocktail bar",
    line: "Six drinks that splash in 3D. Pick a size, the ice and the sweetness, then book a table.",
    url: "https://tagay-bar-npm.vercel.app",
    image: "/work/tagay.webp",
    // Screen recording of the real site, plays muted in the 3D section. "" shows the screenshot instead.
    video: "/work/tagay" as string,
    phone: "/work/tagay-phone.webp",
    features: ["3D drink carousel", "Make-it-yours order builder", "Table booking", "Order tracking"],
    theme: { bg: "oklch(0.52 0.15 262)", accent: "oklch(0.86 0.11 75)", text: "oklch(0.98 0.01 262)" },
  },
  {
    slug: "shitomai",
    name: "Shitomai",
    niche: "Jewelry store",
    line: "Real 3D pieces you can turn, and a ring you can try on with your own camera.",
    url: "https://shitomai.vercel.app",
    image: "/work/shitomai.webp",
    video: "/work/shitomai" as string,
    phone: "/work/shitomai-phone.webp",
    features: ["Turn every piece in 3D", "Camera ring try-on", "Gem color switcher", "Shopping bag"],
    theme: { bg: "oklch(0.25 0.08 20)", accent: "oklch(0.8 0.12 85)", text: "oklch(0.97 0.015 85)" },
  },
] as const;

export const packages = [
  {
    niche: "Cafe",
    name: "Cafe site",
    from: 15000,
    time: "1–2 weeks",
    items: ["Menu with prices and photos", "Open now badge from your hours", "Map, directions and parking notes", "Table and event reservations"],
  },
  {
    niche: "Dental clinic",
    name: "Clinic site",
    from: 15000,
    time: "1–2 weeks",
    items: ["Services with starting prices", "Dentist profiles and schedules", "HMOs you accept", "Appointment request form"],
  },
  {
    niche: "Clothing brand",
    name: "Basic store",
    from: 25000,
    time: "2–3 weeks",
    items: ["Catalog with categories and sizes", "Cart and order form", "GCash, Maya or cash on delivery", "Size guide"],
  },
  {
    niche: "Clothing brand",
    name: "Full store",
    from: 40000,
    time: "2–4 weeks",
    items: ["Everything in Basic store", "Orders and stock in a database", "Receipt uploads", "Admin dashboard for you"],
  },
] as const;

export const addons = [
  { name: "Real booking system", detail: "Time slots, no double bookings, staff admin page", from: 20000 },
  { name: "Online payments", detail: "Card, GCash and Maya paid right on your site", from: 10000 },
] as const;

export const peso = (n: number) => "₱" + n.toLocaleString("en-PH");
