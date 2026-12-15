/**
 * Data-driven list of KGT Ventures subsidiary brands.
 *
 * Adding a new brand object to this array automatically renders a new card
 * on the Home page, the /brands directory, and enables its detail route at `href`.
 */
export const brands = [
  {
    id: "kavvi-sarees",
    name: "Kavvi Sarees",
    category: "Fashion",
    tagline: "Where Every Saree Tells a Story.",
    description:
      "Rising above patterns, fashion outside the box. Not just worn. Remembered. Classic sophistication meets modern style.",
    status: "live",
    href: "/brands/kavvi-sarees",
    websiteUrl: "https://kavvi.in",
    logo: "/kavvi-sarees.jpg",
    imagePosition: "object-top",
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
      },
      {
        id: "kavvi-organza",
        name: "Embroidered Organza",
        subtitle: "Lightweight sheer silhouettes with delicate handcrafted motifs.",
        price: "Curated Collection",
      },
      {
        id: "kavvi-tussar",
        name: "Printed Tussar & Linen Silk",
        subtitle: "Breathable everyday luxury woven for understated poise.",
        price: "Up to ₹16,999",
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
    status: "live",
    href: "/brands/nivala-food",
    logo: "/nivala-food.jpg",
    story: [
      "Born in Ranchi, Jharkhand, Nivala Food brings time-honoured regional recipes—led by traditional hand-crafted Thekua and authentic desi snacks—to households across India.",
      "Every batch is prepared with pure ghee, natural sweeteners, and zero artificial additives, preserving the honest warmth and flavour of home kitchens at modern D2C standards.",
    ],
    products: [
      {
        id: "nivala-thekua",
        name: "Signature Pure-Ghee Thekua",
        subtitle: "Jharkhand's beloved crisp, caramelized traditional delicacy.",
      },
      {
        id: "nivala-namkeen",
        name: "Artisanal Desi Namkeen",
        subtitle: "Small-batch spiced savouries crafted from heritage recipes.",
      },
      {
        id: "nivala-regional",
        name: "Regional Delicacy Hampers",
        subtitle: "Thoughtful festive and family assortments with zero additives.",
      },
    ],
  },
  {
    id: "uphaarly",
    name: "Uphaarly",
    category: "To be announced",
    tagline: "Something thoughtful is on its way.",
    description: "Our upcoming venture is currently in the making. Stay tuned.",
    status: "coming-soon", // "live" | "coming-soon"
    href: "/brands/uphaarly",
    logo: "/upharly-logo.jpg",
  },
];
