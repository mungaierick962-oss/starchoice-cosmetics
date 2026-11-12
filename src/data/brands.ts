import type { Brand } from "@/types/catalog";

// Brand directory transcribed from the retailer's visible brand listing.
// This list is NOT independently verified — some entries may be duplicates,
// spelling variants, or brands with zero listed products. The source name
// is retained in `sourceName`; `displayName` is a cleaned version for the UI.
// Only products actually present in the catalogue show a verified count.
// Source: https://www.starchoicecosmetics.co.ke/ (brand directory).

const sourceNames = [
  "AB Naturals",
  "Acnevit",
  "African Pride",
  "Anashe",
  "Anua",
  "Aunt Jackie's",
  "Aveeno",
  "Batana",
  "Bath and Body Works",
  "Beauty of Joseon",
  "Bio Balance",
  "Bioderma",
  "Black Opal",
  "Cantu",
  "CeraVe",
  "Cetaphil",
  "Clinique",
  "Cosmo",
  "COSRX",
  "Coxir",
  "Crème of Nature",
  "Dadacare",
  "Design Perfection",
  "Doogro",
  "Dove",
  "Dr. C. Tuna",
  "Dr. Clinic",
  "E45",
  "Elentee",
  "Estée Lauder",
  "Facefacts",
  "Fair & White",
  "Farmasi",
  "Femfresh",
  "Garnier",
  "Haru Haru Wonder",
  "Hawaiian Silky",
  "Hollywood",
  "Inatur",
  "Katya Nature",
  "L'Oréal",
  "La Roche-Posay",
  "Lattafa",
  "Lotta Body",
  "Makari",
  "Malibu",
  "Maru.derm",
  "Maybelline",
  "Medicube",
  "Mielle",
  "Missha",
  "Mitchell",
  "Mizani",
  "Mizizi",
  "Neutrogena",
  "Nivea",
  "Nuspa",
  "Originals",
  "Ossat",
  "Palmer's",
  "QV",
  "Revlon",
  "Royal",
  "Sensitive By Nature",
  "Shea Moisture",
  "Shine 'n Jam",
  "Simple",
  "Skin Doctor",
  "Some By Mi",
  "St. Ives",
  "Sulfur 8",
  "Sunny Isle",
  "The Ordinary",
  "Ultra Glow",
  "Uncover",
  "World of Curls",
  "Isntree",
  "SKIN1004",
];

function toId(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function cleanName(name: string): string {
  return name.trim();
}

export const brands: Brand[] = sourceNames.map((n) => ({
  id: toId(n),
  sourceName: n,
  displayName: cleanName(n),
}));

export const brandMap: Record<string, Brand> = Object.fromEntries(
  brands.map((b) => [b.id, b]),
);
