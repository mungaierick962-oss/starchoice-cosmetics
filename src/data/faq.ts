export interface FaqItem {
  q: string;
  a: string;
  placeholder?: boolean;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

const CONTACT_ANSWER =
  "Please contact our team to confirm the current policy for this request. You can reach us on WhatsApp, by phone, or through the contact page.";

// Answers marked `placeholder: true` are NOT verified business policy.
// They must be completed and approved by the business before launch.
export const faqGroups: FaqGroup[] = [
  {
    id: "orders",
    title: "Orders and Shopping",
    items: [
      {
        q: "How do I place an order?",
        a: "Browse the catalogue, add products to your basket, and use the WhatsApp order option to send us your order summary. We will reply to confirm availability and arrange payment and delivery. This prototype does not process online checkout.",
      },
      {
        q: "Can I enquire about a product before ordering?",
        a: "Yes. Every product page has a WhatsApp enquiry button that opens a pre-filled message with the product name. You can also use the contact page for general questions.",
      },
      {
        q: "How do I know whether a product is in stock?",
        a: "Each product card and product page shows the stock status at the time of listing. Because this is a demonstration catalogue, stock may have changed — please confirm current availability on WhatsApp before ordering.",
      },
      {
        q: "Can I change or cancel an order?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "How can I contact customer support?",
        a: "Use the contact page for phone, WhatsApp and email details. Our published hours are Monday to Friday, 9:00 am to 6:00 pm East Africa Time.",
      },
    ],
  },
  {
    id: "products",
    title: "Products and Authenticity",
    items: [
      {
        q: "How can I find a specific product?",
        a: "Use the search bar at the top of the shop page to search by product name or brand. You can also filter by category, brand, price and availability.",
      },
      {
        q: "How do I choose the correct product variant?",
        a: "Where a product has variants such as size or shade, they appear on the product page. If you are unsure which variant suits you, use the WhatsApp enquiry to ask before ordering.",
      },
      {
        q: "How can I check product availability?",
        a: "Stock status is shown on each product. For the most current availability, message us on WhatsApp with the product name.",
      },
      {
        q: "Are the products authentic?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "Where can I find product ingredients and directions?",
        a: "Verified ingredients and directions are not included in this prototype to avoid publishing unverified claims. Please check the product packaging or contact us for details before purchase.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      {
        q: "Which payment methods are accepted?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "Is online payment available?",
        a: "This demonstration prototype does not process online payments. Please contact us on WhatsApp to arrange payment for your order.",
      },
      {
        q: "When is payment required?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "How can I obtain payment confirmation?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
    ],
  },
  {
    id: "shipping",
    title: "Shipping and Delivery",
    items: [
      {
        q: "Where do you deliver?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "How much does delivery cost?",
        a: "Delivery charges are not included in the basket total. Please contact us on WhatsApp to confirm delivery charges for your location before ordering.",
      },
      {
        q: "How long does delivery take?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "Can I track my order?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "Can I change my delivery address?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
    ],
  },
  {
    id: "returns",
    title: "Returns and Refunds",
    items: [
      {
        q: "What is the returns policy?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "Can I return an opened beauty product?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "What should I do if my order arrives damaged?",
        a: "Please contact us as soon as possible through the contact page or WhatsApp with details and, if possible, a photo of the item and packaging.",
      },
      {
        q: "How long do refunds take?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "How do I report an incorrect or missing item?",
        a: "Message us on WhatsApp or through the contact page with your order details and we will help resolve it.",
      },
    ],
  },
  {
    id: "accounts",
    title: "Accounts and Privacy",
    items: [
      {
        q: "Do I need an account to shop?",
        a: "No account is required for this prototype. You can browse, build a basket and send an enquiry on WhatsApp. The basket and wishlist are saved in your browser only.",
      },
      {
        q: "How can I update my account details?",
        a: "This prototype does not include user accounts. Account features can be added in a later phase.",
      },
      {
        q: "How is my personal information handled?",
        a: CONTACT_ANSWER,
        placeholder: true,
      },
      {
        q: "How can I contact the business about a privacy concern?",
        a: "Use the contact page to reach us by phone, WhatsApp or email and mention that your enquiry relates to privacy.",
      },
    ],
  },
];
