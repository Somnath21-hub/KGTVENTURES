import { brands } from './brands.js';

export const siteConfig = {
  name: "KGT Ventures",
  legalName: "Kunal Gupta Technologies",
  tagline: "Building Loved Indian Brands",
  description:
    "KGT Ventures (Kunal Gupta Technologies) is an Indian consumer brand house building and scaling thoughtful, enduring consumer brands.",
  themeColor: "#19110e",

  navLinks: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Brands", to: "/brands" },
    { label: "Founder", to: "/founder" },
    { label: "Contact", to: "/contact" },
  ],

  metrics: [
    { value: String(brands.length).padStart(2, '0'), label: "Ventures in the portfolio" },
    { value: "India", label: "Rooted in regional craft" },
    { value: "D2C", label: "Direct to consumers" },
  ],

  galleryItems: [
    {
      id: "kavvi-luxury-saree",
      title: "KAVVI — The Silence of True Luxury",
      category: "Fashion · Handloom Silk",
      description:
        "Editorial lookbook showcase featuring woven copper-rose and magenta silk drapes crafted with timeless Indian artistry.",
      image: "/images/gallery-kavvi-760.webp",
      thumbnail: "/images/gallery-kavvi-360.webp",
      preview: "/images/gallery-kavvi-480.webp",
    },
    {
      id: "kavvi-elegant-timeless",
      title: "Elegant. Timeless.",
      category: "Fashion · Crimson Organza",
      description:
        "Sheer crimson organza accented with antique zari borders and handcrafted motif work, framed in warm palace architecture.",
      image: "/images/gallery-kavvi-timeless-760.webp",
      thumbnail: "/images/gallery-kavvi-timeless-360.webp",
      preview: "/images/gallery-kavvi-timeless-480.webp",
    },
    {
      id: "kavvi-born-of-stillness",
      title: "Elegance Born of Stillness",
      category: "Fashion · Antique Gold Brocade",
      description:
        "Rich gold-woven brocade paired with a deep vermilion border—celebrating quiet poise and traditional Indian weave.",
      image: "/images/gallery-kavvi-stillness-760.webp",
      thumbnail: "/images/gallery-kavvi-stillness-360.webp",
      preview: "/images/gallery-kavvi-stillness-480.webp",
    },
    {
      id: "kavvi-benchmark-of-poise",
      title: "The Benchmark of Poise",
      category: "Fashion · Olive & Gold Silk",
      description:
        "Luminous olive-champagne silk patterned with geometric zari checks, tailored for the modern connoisseur.",
      image: "/images/gallery-kavvi-poise-760.webp",
      thumbnail: "/images/gallery-kavvi-poise-360.webp",
      preview: "/images/gallery-kavvi-poise-480.webp",
    },
  ],

  founder: {
    name: "Kunal Gupta",
    role: "Founder & CEO",
    location: "Ranchi, Jharkhand",
    shortLocation: "Ranchi, India",
    company: "KGT Pvt. Ltd.",
    backedBy: "MBT Ventures",
    image: "/images/kunal-gupta-760.webp",
    imageSmall: "/images/kunal-gupta-420.webp",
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

  contact: {
    email: "kgtventures2112@gmail.com",
    address: "Ranchi, Jharkhand, India",
  },

  copyright: "© 2026 KGT Ventures. All rights reserved.",
};
