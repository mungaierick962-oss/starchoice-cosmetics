import { Link } from "@/components/Link";
import { PolicyLayout } from "@/components/PolicyLayout";
import { useSeo } from "@/lib/seo";

const PENDING =
  "Please contact our team to confirm the current returns and refund policy for this request.";

export function ReturnsPage() {
  useSeo({
    title: "Returns",
    description:
      "Returns and refund information for Starchoice Cosmetics. Policy sections pending verification before launch.",
  });

  return (
    <PolicyLayout
      eyebrow="After your order"
      title="Returns & refunds"
      intro="Information about returns eligibility, refunds and how to report a problem order. Most sections are pending verification and must be confirmed before launch."
      sections={[
        {
          title: "Returns eligibility",
          body: <p>{PENDING}</p>,
          pending: true,
        },
        {
          title: "Opened beauty products",
          body: <p>{PENDING}</p>,
          pending: true,
        },
        {
          title: "Damaged or incorrect orders",
          body: (
            <p>
              If your order arrives damaged or an item is missing or incorrect, please contact us
              promptly through the{" "}
              <Link to="/contact" className="text-sage-600 underline">contact page</Link> or WhatsApp
              with your order details and a photo if possible.
            </p>
          ),
        },
        {
          title: "Refund methods and timelines",
          body: <p>{PENDING}</p>,
          pending: true,
        },
        {
          title: "How to start a return",
          body: (
            <p>
              To request a return, message us on WhatsApp or via the{" "}
              <Link to="/contact" className="text-sage-600 underline">contact page</Link> with your
              order details. We will guide you through the next steps once the policy is confirmed.
            </p>
          ),
        },
        {
          title: "Contact",
          body: (
            <p>
              For any returns question, reach us on WhatsApp, by phone, or via the{" "}
              <Link to="/contact" className="text-sage-600 underline">contact page</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
