/**
 * Central site configuration for KGT Ventures.
 * Replace placeholder values (marked with PLACEHOLDER) before production launch.
 */
export const siteConfig = {
  name: "KGT Ventures",
  legalName: "Kunal Gupta Technologies",
  tagline: "Building Loved Indian Brands",
  description:
    "KGT Ventures (Kunal Gupta Technologies) is an Indian consumer brand house building and scaling thoughtful, enduring consumer brands.",
  themeColor: "#0f0f10",
  logo: "/kgt-logo.png",
  // PLACEHOLDER: Update with your production domain
  siteUrl: "https://kgtventures.com",
  ogImage: "/kgt-logo.png",

  navLinks: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Brands", to: "/brands" },
    { label: "Founder", to: "/founder" },
    { label: "Contact", to: "/contact" },
  ],

  footerLinks: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Brands", to: "/brands" },
    { label: "Founder", to: "/founder" },
    { label: "Contact", to: "/contact" },
    // PLACEHOLDER: Replace with dedicated Privacy & Terms pages when published
    { label: "Privacy", to: "/contact?topic=privacy", isPlaceholder: true },
    { label: "Terms", to: "/contact?topic=terms", isPlaceholder: true },
  ],

  // PLACEHOLDER: Update marquee labels as needed
  trustStrip: [
    "Brand House",
    "Quality-First",
    "India-Rooted",
    "D2C Innovation",
    "Craft & Heritage",
    "Thoughtful Ventures",
  ],

  // PLACEHOLDER: Update key highlight stats
  metrics: [
    { value: "03", label: "Ventures & Counting" },
    { value: "India", label: "Rooted Craft" },
    { value: "D2C", label: "Modern Commerce" },
  ],

  // Data-driven Festive Privileges / Coupon Cards
  coupons: [
    {
      num: "01",
      category: "Dry Fruits & Foods",
      title: "Enjoy 10% Off Above ₹299",
      code: "SAVE10",
      image: "/coupons/coupon-1.jpg",
    },
    {
      num: "02",
      category: "Festive Special",
      title: "Unwrap 30% Off Everything",
      code: "FEST30",
      image: "/coupons/coupon-2.jpg",
    },
    {
      num: "03",
      category: "Candles & Gifting",
      title: "10% Off Orders Above ₹299",
      code: "GLOW10",
      image: "/coupons/coupon-3.jpg",
    },
    {
      num: "04",
      category: "Saree Collection",
      title: "Flat 30% Off Silk Sarees",
      code: "SAREE30",
      image: "/coupons/coupon-4.jpg",
    },
  ],

  // Hero floating showcase cards (Food, Fashion, Technology)
  heroBgImage: "/hero-bg.jpg",
  heroShowcase: [
    {
      num: "01",
      label: "Food",
      title: "Culinary Craft",
      image: "/hero-food.jpg",
    },
    {
      num: "02",
      label: "Fashion",
      title: "Heritage Textiles",
      image: "/hero-fashion.jpg",
    },
    {
      num: "03",
      label: "Technology",
      title: "Modern Hardware",
      image: "/hero-tech.jpg",
    },
  ],

  // Data-driven Gallery / Inventory items (add new objects here to display more photos)
  galleryItems: [
    {
      id: "kavvi-luxury-saree",
      title: "KAVVI — The Silence of True Luxury",
      category: "Fashion · Handloom Silk",
      edition: "Signature Archive · 01",
      description:
        "Editorial lookbook showcase featuring woven copper-rose and magenta silk drapes crafted with timeless Indian artistry.",
      image: "/gallery-kavvi.jpg",
    },
    {
      id: "kavvi-elegant-timeless",
      title: "Elegant. Timeless.",
      category: "Fashion · Crimson Organza",
      edition: "Heritage Edit · 02",
      description:
        "Sheer crimson organza accented with antique zari borders and handcrafted motif work, framed in warm palace architecture.",
      image: "/gallery-kavvi-timeless.webp",
    },
    {
      id: "kavvi-born-of-stillness",
      title: "Elegance Born of Stillness",
      category: "Fashion · Antique Gold Brocade",
      edition: "Heritage Edit · 03",
      description:
        "Rich gold-woven brocade paired with a deep vermilion border—celebrating quiet poise and traditional Indian weave.",
      image: "/gallery-kavvi-stillness.webp",
    },
    {
      id: "kavvi-benchmark-of-poise",
      title: "The Benchmark of Poise",
      category: "Fashion · Olive & Gold Silk",
      edition: "Modern Connoisseur · 04",
      description:
        "Luminous olive-champagne silk patterned with geometric zari checks, tailored for the modern connoisseur.",
      image: "/gallery-kavvi-poise.webp",
    },
  ],

  founder: {
    name: "Kunal Gupta",
    role: "Founder & CEO",
    age: "Age 22",
    location: "Ranchi, Jharkhand",
    shortLocation: "Ranchi, India",
    company: "KGT Pvt. Ltd.",
    backedBy: "MBT Ventures",
    focus: "Backed by MBT Ventures ($60M+ AUM)",
    image: "/kunal-gupta.jpg",
    quote:
      "Coming from Ranchi, I've seen how deeply our culture is rooted in craftsmanship. I want to transform that heritage into globally recognized brands.",
    shortBio:
      "At 22, Kunal launched KGT Ventures to build premium D2C brands that honour Indian craftsmanship. Backed by MBT Ventures ($60M+ AUM), his vision: make Indian-made luxury globally admired.",
    story: [
      "At 22, Kunal Gupta launched KGT Ventures with a clear observation: India produces world-class food, textiles, and jewellery — but most reach consumers without the branding they deserve.",
      "MBT Ventures — managing over $60M in assets — backed his vision. Under his leadership, three brands now serve the Indian consumer: Nivala Food (authentic snacks), Kavvi Sarees (kavvi.in), and Kartushi (statement jewellery).",
      "His approach is systematic: find untapped potential, build emotionally resonant brands, scale with D2C distribution. Not chasing trends — building things that last.",
    ],
    pillars: [
      {
        title: "Heritage is an asset",
        description:
          "India's cultural richness is a competitive advantage waiting to be unlocked.",
      },
      {
        title: "Quality over quantity",
        description:
          "Three extraordinary brands beat thirty mediocre ones.",
      },
      {
        title: "D2C is the future",
        description:
          "Direct-to-consumer means controlling the experience end-to-end.",
      },
      {
        title: "Build for generations",
        description:
          "We're not chasing trends. We're building brands that endure.",
      },
    ],
    milestones: [
      {
        label: "The Vision",
        description:
          "Identified the gap between India's product heritage and modern brand experiences.",
      },
      {
        label: "Company Founded",
        description:
          "Kunal Gupta Technologies Pvt. Ltd. registered as a D2C brand venture.",
      },
      {
        label: "MBT Ventures Backs KGT",
        description:
          "Global investment firm ($60M+ AUM) validates the vision.",
      },
      {
        label: "Kavvi Sarees Launches",
        description:
          "First brand debuts on kavvi.in with curated Banarasi, organza & silk collections.",
      },
      {
        label: "Kartushi Enters Market",
        description:
          "Premium jewellery brand launches — statement pieces, bridal collections.",
      },
      {
        label: "Nivala Food Begins",
        description:
          "Authentic Thekua & desi snacks from Jharkhand go pan-India.",
      },
    ],
  },

  // Contact details
  contact: {
    email: "kgtventures2112@gmail.com",
    // PLACEHOLDER: Replace with actual phone & office address
    phone: "+91 98000 00000",
    address: "India",
  },

  // PLACEHOLDER: Replace with actual social profile URLs
  socialLinks: [
    { name: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
    { name: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { name: "X", href: "https://x.com", icon: "twitter" },
  ],

  copyright: "© 2026 KGT Ventures. All rights reserved.",
};
