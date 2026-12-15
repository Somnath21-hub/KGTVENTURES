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
    { value: "01+", label: "Ventures in Progress" },
    { value: "India", label: "Rooted Craft" },
    { value: "D2C", label: "Modern Commerce" },
  ],

  // Hero floating showcase cards (Food, Fashion, Technology)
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

  // PLACEHOLDER: Replace with actual founder details & portrait path (e.g., "/founder.jpg")
  founder: {
    name: "Kunal Gupta",
    role: "Founder & CEO",
    location: "India",
    company: "KGT Ventures",
    focus: "Consumer Brand House",
    image: "/kunal-gupta.jpg",
    quote:
      "We are building consumer brands rooted in Indian craft and designed to earn lasting trust.",
    shortBio:
      "Kunal founded KGT Ventures (Kunal Gupta Technologies) with a clear conviction: India produces extraordinary craft and ideas, and deserves homegrown consumer brands built with patience, honesty, and design clarity.",
    story: [
      "/* PLACEHOLDER */ Kunal Gupta launched KGT Ventures with a simple observation: Indian consumers are increasingly discerning, yet many everyday categories still lack thoughtful, design-led homegrown brands.",
      "/* PLACEHOLDER */ Rather than chasing fleeting trends, KGT Ventures focuses on building enduring brands from first principles—starting with product integrity, storytelling, and modern direct-to-consumer distribution.",
      "/* PLACEHOLDER */ With Uphaarly currently in development as our first venture, the focus remains steady: craft things that last and earn trust one customer at a time.",
    ],
    pillars: [
      {
        title: "First-Principles Product",
        description:
          "PLACEHOLDER — Every brand starts with genuine utility, tested materials, and zero shortcuts.",
      },
      {
        title: "Design & Narrative",
        description:
          "PLACEHOLDER — Clear visual identity and honest storytelling that resonates across India.",
      },
      {
        title: "Disciplined Growth",
        description:
          "PLACEHOLDER — Sustainable unit economics and omnichannel distribution built for longevity.",
      },
    ],
    milestones: [
      {
        label: "The Thesis",
        description:
          "PLACEHOLDER — Identified the opportunity to build design-led, quality-first consumer brands out of India.",
      },
      {
        label: "Founding KGT Ventures",
        description:
          "PLACEHOLDER — Established Kunal Gupta Technologies as a focused parent brand house.",
      },
      {
        label: "Building Uphaarly",
        description:
          "PLACEHOLDER — Initiated product development and brand architecture for our first subsidiary venture.",
      },
      {
        label: "Looking Ahead",
        description:
          "PLACEHOLDER — Preparing for launch and laying the groundwork for future ventures in the portfolio.",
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
