import type { Product } from "@/types/catalog";

// Initial demonstration catalogue. Product names, prices and availability
// are transcribed from the retailer's published listing and marked as
// requiring verification before publication.
// Source: https://www.starchoicecosmetics.co.ke/
//
// Product images below are licensed Pexels photography used as neutral
// placeholders. They are NOT the authentic product photographs and are
// flagged with imageVerified: false. Replace each with an authorised
// product image before launch.

const STOCK_IMG =
  "https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const SERUM_IMG =
  "https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const HAIR_IMG =
  "https://images.pexels.com/photos/3993461/pexels-photo-3993461.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const FACE_IMG =
  "https://images.pexels.com/photos/3735615/pexels-photo-3735615.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const CREAM_IMG =
  "https://images.pexels.com/photos/3737599/pexels-photo-3737599.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const OIL_IMG =
  "https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const MAKEUP_IMG =
  "https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const PERFUME_IMG =
  "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const WASH_IMG =
  "https://images.pexels.com/photos/4202391/pexels-photo-4202391.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

export const products: Product[] = [
  {
    id: "p001",
    name: "11 in 1 Argan Oil from Morocco Hair Treatment / Heat Protector",
    brand: "Design Perfection",
    category: "haircare",
    price: 1700,
    description:
      "A multi-benefit hair treatment infused with argan oil from Morocco, designed to nourish and protect hair from heat styling. Out of stock at the time of listing.",
    image: HAIR_IMG,
    imageVerified: false,
    inStock: false,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isOnOffer: false,
  },
  {
    id: "p002",
    name: "25 Miracle Milk Leave-In Conditioner",
    brand: "Aunt Jackie's",
    category: "haircare",
    price: 6000,
    description:
      "A leave-in conditioning milk formulated to soften, detangle and protect hair, helping to reduce breakage between washes.",
    image: HAIR_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isBestSeller: true,
  },
  {
    id: "p003",
    name: "25 Miracle Nourishing Hair Oil",
    brand: "Aunt Jackie's",
    category: "haircare",
    price: 5400,
    description:
      "A nourishing hair oil designed to condition and add shine, helping to manage dry or frizz-prone hair.",
    image: OIL_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
  },
  {
    id: "p004",
    name: "AB Naturals Rosemary Conditioner",
    brand: "AB Naturals",
    category: "haircare",
    price: 1700,
    description:
      "A rosemary-infused conditioner intended to support a healthy, refreshed scalp and conditioned hair.",
    image: HAIR_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isNew: true,
  },
  {
    id: "p005",
    name: "ACNEVIT Anti-Acne Serum",
    brand: "Acnevit",
    category: "skincare",
    price: 2600,
    description:
      "A targeted anti-acne serum for blemish-prone skin. Use as directed and patch-test before first application.",
    image: SERUM_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isBestSeller: true,
  },
  {
    id: "p006",
    name: "AHA+BHA Charcoal Anti-Blemish Serum",
    brand: "Some By Mi",
    category: "skincare",
    price: 1900,
    description:
      "An exfoliating serum combining AHA, BHA and charcoal for blemish-prone and congested skin.",
    image: SERUM_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isNew: true,
  },
  {
    id: "p007",
    name: "AHA, BHA, PHA 30 Days Miracle Toner",
    brand: "Some By Mi",
    category: "skincare",
    price: 3400,
    description:
      "A multi-acid toner from the 30 Days Miracle range, designed to gently exfoliate and clarify the complexion.",
    image: FACE_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isBestSeller: true,
  },
  {
    id: "p008",
    name: "Anashe Vegan Eyebrow Pencil Black",
    brand: "Anashe",
    category: "makeup",
    price: 680,
    description:
      "A vegan eyebrow pencil in black for defined, natural-looking brows.",
    image: MAKEUP_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isNew: true,
  },
  {
    id: "p009",
    name: "AB Naturals Coconut Shampoo",
    brand: "AB Naturals",
    category: "haircare",
    price: null,
    description:
      "A coconut-based cleansing shampoo. Price not listed at the time of collection — please enquire for current pricing.",
    image: WASH_IMG,
    imageVerified: false,
    inStock: false,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
  },
  {
    id: "p010",
    name: "AB Naturals Rosemary Shampoo",
    brand: "AB Naturals",
    category: "haircare",
    price: 1400,
    description:
      "A rosemary-infused shampoo designed to cleanse and refresh the scalp.",
    image: WASH_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
  },
  {
    id: "p011",
    name: "Absolut Repair Molecular Professional Mask",
    brand: "L'Oréal",
    category: "haircare",
    price: 4400,
    description:
      "A professional molecular repair hair mask intended to restore weakened, damaged hair.",
    image: CREAM_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isBestSeller: true,
  },
  {
    id: "p012",
    name: "AcneVit Anti-Acne Cleansing Gel 200ml",
    brand: "Acnevit",
    category: "skincare",
    price: 1900,
    description:
      "A 200ml anti-acne cleansing gel for daily use on blemish-prone skin. Out of stock at the time of listing.",
    image: WASH_IMG,
    imageVerified: false,
    inStock: false,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
  },
  {
    id: "p013",
    name: "African Black Soap Bamboo Charcoal Deep Cleansing Shampoo",
    brand: "Shea Moisture",
    category: "haircare",
    price: 1590,
    description:
      "A deep-cleansing shampoo formulated with African black soap and bamboo charcoal for a refreshed scalp.",
    image: WASH_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isOnOffer: true,
    originalPrice: 1890,
  },
  {
    id: "p014",
    name: "Age Perfect Cell Renew Midnight Serum",
    brand: "L'Oréal",
    category: "skincare",
    price: 3650,
    description:
      "A regenerating midnight serum from the Age Perfect range. Out of stock at the time of listing.",
    image: SERUM_IMG,
    imageVerified: false,
    inStock: false,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
  },
  {
    id: "p015",
    name: "Age Perfect Cell Renewal Midnight Regenerative Cream",
    brand: "L'Oréal",
    category: "skincare",
    price: 3700,
    description:
      "A regenerative night cream designed to support skin renewal as part of the Age Perfect range.",
    image: CREAM_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
  },
  {
    id: "p016",
    name: "AHA-BHA-PHA 30 Days Miracle Acne Clear Body Cleanser",
    brand: "Some By Mi",
    category: "bodycare",
    price: 2870,
    description:
      "A multi-acid body cleanser from the 30 Days Miracle range for blemish-prone body skin.",
    image: WASH_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
  },
  {
    id: "p017",
    name: "AHA-BHA-PHA 30 Days Miracle Serum",
    brand: "Some By Mi",
    category: "skincare",
    price: 3100,
    description:
      "A concentrated serum combining AHA, BHA and PHA to clarify and refine blemish-prone skin.",
    image: SERUM_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isBestSeller: true,
    isOnOffer: true,
    originalPrice: 3400,
  },
  {
    id: "p018",
    name: "Ameerat",
    brand: "Lattafa",
    category: "fragrance",
    price: 2400,
    description:
      "Ameerat fragrance by Lattafa. A full description and notes will be added once verified.",
    image: PERFUME_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isNew: true,
  },
  {
    id: "p019",
    name: "Ampro UG Ultra Glow Cocoa Butter Lotion",
    brand: "Ultra Glow",
    category: "bodycare",
    price: 1150,
    description:
      "A cocoa butter body lotion intended to soften and even the look of skin tone.",
    image: STOCK_IMG,
    imageVerified: false,
    inStock: true,
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
    isOnOffer: true,
  },
  {
    id: "p020",
    name: "AHA+BHA Charcoal Anti-Blemish Serum (Travel)",
    brand: "Some By Mi",
    category: "skincare",
    price: 1900,
    description:
      "Travel-size anti-blemish serum with charcoal and exfoliating acids. Same formula, convenient size.",
    image: SERUM_IMG,
    imageVerified: false,
    inStock: true,
    variants: [
      { name: "size", value: "30ml" },
      { name: "size", value: "50ml" },
    ],
    source: "starchoicecosmetics.co.ke product listing",
    lastVerified: "2026-10-30",
  },
];

export const productMap: Record<string, Product> = Object.fromEntries(
  products.map((p) => [p.id, p]),
);
