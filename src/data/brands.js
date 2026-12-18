/**
 * Data-driven list of KGT Ventures subsidiary brands.
 *
 * Each entry supplies the directory, navigation, ecosystem, inquiry selector,
 * and venture detail route at `href`. Optional content renders when provided.
 */
export const brands = [
  {
    id: "kavvi-sarees",
    name: "Kavvi Sarees",
    category: "Fashion",
    tagline: "Where Every Saree Tells a Story.",
    description:
      "Rising above patterns, fashion outside the box. Not just worn. Remembered. Classic sophistication meets modern style.",
    portfolioDescription: "Banarasi silk, embroidered organza and contemporary sarees rooted in India’s weaving traditions.",
    status: "live",
    href: "/brands/kavvi-sarees",
    websiteUrl: "https://kavvi.in",
    archive: true,
    philosophy: "Showcase Indian textile artistry through drapes that feel at home in a contemporary wardrobe.",
    image: "/images/kavvi-sarees-760.webp",
    imageSrcSet: "/images/kavvi-sarees-420.webp 420w, /images/kavvi-sarees-640.webp 640w, /images/kavvi-sarees-760.webp 760w",
    featureSrcSet: "/images/kavvi-sarees-feature-460.avif 460w, /images/kavvi-sarees-feature-760.avif 760w",
    imageAlt: "Woman wearing a bright orange saree in a sunlit courtyard",
    width: 760,
    height: 950,
    story: [
      "Kavvi Sarees celebrates India's extraordinary weaving heritage through curated Banarasi silk, embroidered organza, printed tussar, and contemporary linen silk drapes.",
      "Designed for modern women who appreciate textile artistry, bridal elegance, and thoughtful gifting—each collection pairs classic Indian craftsmanship with effortless contemporary poise.",
    ],
    products: [
      {
        id: "kavvi-banarasi",
        name: "Woven Banarasi Silk",
        subtitle: "Curated heritage zari drapes for weddings & timeless occasions.",
        price: "From ₹3,699",
        image: "/images/gallery-kavvi-stillness-760.webp",
        imageSrcSet: "/images/gallery-kavvi-stillness-360.webp 360w, /images/gallery-kavvi-stillness-480.webp 480w, /images/gallery-kavvi-stillness-760.webp 760w",
        imageAlt: "Kavvi lookbook portrait in antique gold brocade with a vermilion border",
      },
      {
        id: "kavvi-organza",
        name: "Embroidered Organza",
        subtitle: "Lightweight sheer silhouettes with delicate handcrafted motifs.",
        price: "Curated Collection",
        image: "/images/gallery-kavvi-timeless-760.webp",
        imageSrcSet: "/images/gallery-kavvi-timeless-360.webp 360w, /images/gallery-kavvi-timeless-480.webp 480w, /images/gallery-kavvi-timeless-760.webp 760w",
        imageAlt: "Kavvi lookbook portrait in a sheer crimson organza saree",
      },
      {
        id: "kavvi-tussar",
        name: "Printed Tussar & Linen Silk",
        subtitle: "Breathable everyday luxury woven for understated poise.",
        price: "Up to ₹16,999",
        image: "/images/kavvi-sarees-760.webp",
        imageSrcSet: "/images/kavvi-sarees-420.webp 420w, /images/kavvi-sarees-640.webp 640w, /images/kavvi-sarees-760.webp 760w",
        imageAlt: "Woman wearing a bright printed orange saree in a sunlit courtyard",
      },
    ],
  },
  {
    id: "nivala-food",
    name: "Nivala Food",
    category: "Food & Snacks",
    tagline: "Authentic Desi Snacks & Traditional Indian Foods.",
    description:
      "Traditional Thekua and authentic desi snacks from Jharkhand. Pure ghee, natural sweeteners, zero additives.",
    portfolioDescription: "Traditional Thekua and regional snacks from Jharkhand, made with pure ghee and natural sweeteners.",
    status: "live",
    href: "/brands/nivala-food",
    philosophy: "Keep the character of regional recipes by starting with familiar ingredients and small-batch preparation.",
    image: "/images/nivala-food-760.webp",
    imageSrcSet: "/images/nivala-food-420.webp 420w, /images/nivala-food-640.webp 640w, /images/nivala-food-760.webp 760w",
    featureSrcSet: "/images/nivala-food-feature-460.avif 460w, /images/nivala-food-feature-760.avif 760w",
    imageAlt: "Brass plate of traditional Indian sweets and savoury snacks",
    width: 760,
    height: 950,
    story: [
      "Born in Ranchi, Jharkhand, Nivala Food brings time-honoured regional recipes—led by traditional hand-crafted Thekua and authentic desi snacks—to households across India.",
      "Every batch is prepared with pure ghee, natural sweeteners, and zero artificial additives, preserving the honest warmth and flavour of home kitchens at modern D2C standards.",
    ],
    products: [
      {
        id: "nivala-thekua",
        name: "Signature Pure-Ghee Thekua",
        subtitle: "Jharkhand's beloved crisp, caramelized traditional delicacy.",
        image: "/images/nivala-thekua-520.webp",
        imageSrcSet: "/images/nivala-thekua-360.webp 360w, /images/nivala-thekua-520.webp 520w, /images/nivala-thekua-760.webp 760w",
        imageAlt: "Illustrative serving of golden, hand-patterned Thekua on a brass plate",
      },
      {
        id: "nivala-namkeen",
        name: "Artisanal Desi Namkeen",
        subtitle: "Small-batch spiced savouries crafted from heritage recipes.",
        image: "/images/nivala-namkeen-520.webp",
        imageSrcSet: "/images/nivala-namkeen-360.webp 360w, /images/nivala-namkeen-520.webp 520w, /images/nivala-namkeen-760.webp 760w",
        imageAlt: "Illustrative bowl of traditional Indian sev and savoury namkeen",
      },
      {
        id: "nivala-regional",
        name: "Regional Delicacy Hampers",
        subtitle: "Thoughtful festive and family assortments with zero additives.",
        image: "/images/nivala-hampers-520.webp",
        imageSrcSet: "/images/nivala-hampers-360.webp 360w, /images/nivala-hampers-520.webp 520w, /images/nivala-hampers-760.webp 760w",
        imageAlt: "Illustrative woven basket filled with Thekua, mathri and savoury snacks",
      },
    ],
  },
  {
    id: "uphaarly",
    name: "Uphaarly",
    category: "To be announced",
    tagline: "Something thoughtful is on its way.",
    description: "Our upcoming venture is currently in the making. Stay tuned.",
    portfolioDescription: "Our next venture is in development. Sign up to hear when Uphaarly launches.",
    status: "coming-soon", // "live" | "coming-soon"
    href: "/brands/uphaarly",
    logo: "/images/uphaarly.webp",
    image: "/images/uphaarly.webp",
    imageAlt: "Uphaarly wordmark and wrapped gift emblem",
    width: 640,
    height: 450,
  },
];

export function findBrand(id) {
  return brands.find((brand) => brand.id === (id === 'upharly' ? 'uphaarly' : id));
}

export function brandInquiryUrl(brand) {
  const topic = brand.status === 'coming-soon' ? 'general' : 'products';
  return `/contact?venture=${encodeURIComponent(brand.id)}&topic=${topic}`;
}
