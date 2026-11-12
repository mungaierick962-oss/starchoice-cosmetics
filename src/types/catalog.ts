// Product data model. Data is kept separate from the UI so the catalogue
// can scale to hundreds of products without new components.

export type CategorySlug =
  | "skincare"
  | "makeup"
  | "haircare"
  | "bodycare"
  | "footcare"
  | "fragrance"
  | "kids"
  | "wash"
  | "body-butter";

export interface Category {
  slug: CategorySlug;
  name: string;
  blurb: string;
  image: string;
  imageAlt: string;
}

export interface ProductVariant {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategorySlug;
  price: number | null; // KES. null = price on enquiry.
  originalPrice?: number | null; // only when a genuine sale is verified.
  description: string;
  image: string;
  imageVerified: boolean;
  gallery?: string[];
  inStock: boolean;
  variants?: ProductVariant[];
  sku?: string;
  source: string;
  lastVerified: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  isOnOffer?: boolean;
}

export interface Brand {
  id: string; // stable id
  sourceName: string; // name as transcribed from the retailer directory
  displayName: string; // cleaned display name
}
