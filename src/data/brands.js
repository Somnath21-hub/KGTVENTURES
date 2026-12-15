/**
 * Data-driven list of KGT Ventures subsidiary brands.
 *
 * Adding a new brand object to this array automatically renders a new card
 * on the Home page, the /brands directory, and enables its detail route at `href`.
 *
 * Fields:
 * - id: string (matches the URL slug in /brands/:brandId)
 * - name: string
 * - category: string
 * - tagline: string (used as teaser on the brand detail page)
 * - description: string (one-line summary displayed on the card)
 * - status: "live" | "coming-soon"
 * - href: string (route path, e.g. "/brands/uphaarly")
 * - logo: string | null (image URL/path, or null for automatic monogram fallback)
 *
 * Optional fields for "live" brands (used by BrandPage full layout):
 * - story: string[] (paragraphs for the brand story section)
 * - websiteUrl: string (optional external storefront URL)
 * - products: Array<{ id: string, name: string, subtitle: string, price?: string }>
 */
export const brands = [
  {
    id: "uphaarly",
    name: "Uphaarly",
    category: "To be announced",
    tagline: "Something thoughtful is on its way.",
    description: "Our first venture is currently in the making. Stay tuned.",
    status: "coming-soon", // "live" | "coming-soon"
    href: "/brands/uphaarly",
    logo: "/upharly-logo.jpg",
  },
];
