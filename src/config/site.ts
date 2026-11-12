// Central site configuration. All business details are configurable here
// so they can be replaced after authorisation. This prototype is an
// independent demonstration and is not the retailer's official store.

export const siteConfig = {
  name: "Starchoice Cosmetics",
  tagline: "Beauty & skincare, thoughtfully chosen.",
  // Independent demonstration notice — keep visible until authorised.
  disclaimer:
    "Independent demonstration prototype. Not affiliated with or endorsed by Starchoice Cosmetics.",
  contact: {
    phone: "+254717068829",
    phoneDisplay: "+254 717 068 829",
    whatsapp: "254717068829",
    email: "sales@starchoicecosmetics.co.ke",
    addressLines: [
      "Biashara Street, Pongezi Plaza Building",
      "Kiambu Road, Thindigua, Kiambu, Kenya",
    ],
    hours: "Monday–Friday, 9:00 am–6:00 pm East Africa Time",
  },
  announcement:
    "Free local guidance on every order — message us on WhatsApp before you check out.",
  social: {
    instagram: "#",
    facebook: "#",
    tiktok: "#",
  },
} as const;

export const currency = {
  code: "KES",
  symbol: "KSh",
  locale: "en-KE",
} as const;

export function formatPrice(value: number): string {
  if (!Number.isFinite(value)) return "Price on enquiry";
  return `${currency.symbol} ${value.toLocaleString(currency.locale)}`;
}
