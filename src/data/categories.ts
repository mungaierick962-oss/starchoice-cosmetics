import type { Category } from "@/types/catalog";

// Category images are licensed Pexels photography used here as editorial
// placeholders. Replace with authorised product photography before launch.
export const categories: Category[] = [
  {
    slug: "skincare",
    name: "Skincare",
    blurb: "Cleansers, serums and moisturisers for every step of your routine.",
    image:
      "https://images.pexels.com/photos/7691159/pexels-photo-7691159.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Minimalist skincare products arranged on a soft surface.",
  },
  {
    slug: "makeup",
    name: "Makeup",
    blurb: "Complexion, colour and definition for a finished, natural look.",
    image:
      "https://images.pexels.com/photos/7256102/pexels-photo-7256102.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Flat lay of foundation, concealer and compact powder on beige.",
  },
  {
    slug: "haircare",
    name: "Haircare",
    blurb: "Shampoos, conditioners and treatments for healthy, nourished hair.",
    image:
      "https://images.pexels.com/photos/7440062/pexels-photo-7440062.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Collection of haircare products including shampoos and combs.",
  },
  {
    slug: "bodycare",
    name: "Bodycare",
    blurb: "Lotions, butters and washes to care for skin from top to toe.",
    image:
      "https://images.pexels.com/photos/5240657/pexels-photo-5240657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Woman applying body lotion as part of a skincare routine.",
  },
  {
    slug: "footcare",
    name: "Footcare",
    blurb: "Treatments and creams to keep hardworking feet soft and comfortable.",
    image:
      "https://images.pexels.com/photos/5938222/pexels-photo-5938222.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Close-up of a person applying moisturising cream to skin.",
  },
  {
    slug: "fragrance",
    name: "Fragrance",
    blurb: "Eau de parfum and colognes to finish every impression.",
    image:
      "https://images.pexels.com/photos/1666405/pexels-photo-1666405.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Elegant perfume bottle casting soft shadows.",
  },
  {
    slug: "kids",
    name: "Kids Range",
    blurb: "Gentle products formulated with young skin in mind.",
    image:
      "https://images.pexels.com/photos/8049841/pexels-photo-8049841.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Minimalist mockup of two soft squeeze bottles on a textured surface.",
  },
  {
    slug: "wash",
    name: "Wash",
    blurb: "Body washes and cleansers for fresh, clean skin every day.",
    image:
      "https://images.pexels.com/photos/8467957/pexels-photo-8467957.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Haircare bottles and cleansing products on a clean counter.",
  },
  {
    slug: "body-butter",
    name: "Body Butter / Hair Food",
    blurb: "Rich, deeply moisturising butters and hair foods for intense care.",
    image:
      "https://images.pexels.com/photos/7281634/pexels-photo-7281634.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    imageAlt: "Close-up of a person applying cream to their arm.",
  },
];

export const categoryMap: Record<string, Category> = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
);
