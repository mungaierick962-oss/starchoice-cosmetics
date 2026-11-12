import { siteConfig } from "@/config/site";

// Centralised WhatsApp helpers. The number is read from the site config so
// it can be replaced after authorisation without editing multiple files.
// These helpers only build a wa.me URL — they do not send a message.

export function whatsappNumber(): string {
  return siteConfig.contact.whatsapp;
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(message)}`;
}

export function generalEnquiryMessage(): string {
  return `Hello ${siteConfig.name}, I would like to enquire about your products.`;
}

export function productEnquiryMessage(productName: string, brand?: string): string {
  return `Hello ${siteConfig.name}, I would like to enquire about: ${productName}${
    brand ? ` (${brand})` : ""
  }. Is it available, and what is the current price?`;
}

export interface OrderLine {
  name: string;
  brand?: string;
  quantity: number;
  unitPrice: number | null;
}

export function orderSummaryMessage(lines: OrderLine[], subtotal: number | null): string {
  const header = `Hello ${siteConfig.name}, I would like to place the following order:`;
  const body = lines
    .map((l) => {
      const price = l.unitPrice != null ? `KSh ${l.unitPrice.toLocaleString("en-KE")}` : "price on enquiry";
      const b = l.brand ? ` ${l.brand}` : "";
      return `• ${l.quantity}x ${l.name}${b} — ${price}`;
    })
    .join("\n");
  const total =
    subtotal != null
      ? `Subtotal (items only, delivery not included): KSh ${subtotal.toLocaleString("en-KE")}`
      : "Subtotal: price on enquiry";
  const footer =
    "Please confirm availability, delivery charges and payment instructions. This message is an enquiry and not a confirmed order.";
  return [header, body, total, footer].join("\n\n");
}
