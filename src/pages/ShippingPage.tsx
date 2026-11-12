import { Link } from "@/components/Link";
import { PolicyLayout } from "@/components/PolicyLayout";
import { useSeo } from "@/lib/seo";

const PENDING =
  "Please contact our team to confirm the current policy for this request before placing your order.";

export function ShippingPage() {
  useSeo({
    title: "Shipping",
    description:
      "Shipping and delivery information for Starchoice Cosmetics. Policy sections pending verification before launch.",
  });

  return (
    <PolicyLayout
      eyebrow="Delivery"
      title="Shipping & delivery"
      intro="Information about where we deliver, how orders are processed, and what to expect. Several sections are pending verification and must be confirmed before launch."
      sections={[
        {
          title: "Delivery areas",
          body: <p>{PENDING}</p>,
          pending: true,
        },
        {
          title: "Delivery charges",
          body: (
            <p>
              Delivery charges are not included in the basket subtotal and depend on your location.
              Please confirm delivery fees with us on WhatsApp before ordering.
            </p>
          ),
        },
        {
          title: "Estimated delivery times",
          body: <p>{PENDING}</p>,
          pending: true,
        },
        {
          title: "Order processing",
          body: (
            <p>
              Orders are handled during our published contact hours (Monday–Friday, 9:00 am–6:00 pm
              East Africa Time). We will confirm availability and arrange dispatch after you place an
              enquiry.
            </p>
          ),
        },
        {
          title: "Order tracking",
          body: <p>{PENDING}</p>,
          pending: true,
        },
        {
          title: "Damaged or incorrect orders",
          body: (
            <p>
              If your order arrives damaged or an item is incorrect, please contact us as soon as
              possible through the{" "}
              <Link to="/contact" className="text-sage-600 underline">contact page</Link> or WhatsApp,
              with details and a photo if possible.
            </p>
          ),
        },
        {
          title: "Contact",
          body: (
            <p>
              For any delivery question, reach us on WhatsApp, by phone, or via the{" "}
              <Link to="/contact" className="text-sage-600 underline">contact page</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
