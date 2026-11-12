import { Minus, Plus, Trash2, ShoppingBag, AlertCircle } from "lucide-react";
import { Link } from "@/components/Link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useShop } from "@/context/ShopContext";
import { formatPrice } from "@/config/site";
import { orderSummaryMessage } from "@/lib/whatsapp";
import { useSeo } from "@/lib/seo";

export function CartPage() {
  const { resolvedCart, subtotal, setQuantity, removeFromCart, clearCart } = useShop();

  useSeo({
    title: "Your Basket",
    description: "Review your selected products and send your order summary on WhatsApp.",
  });

  if (resolvedCart.length === 0) {
    return (
      <div className="container-px mx-auto max-w-3xl py-20 text-center">
        <ShoppingBag className="mx-auto h-10 w-10 text-charcoal-400" />
        <h1 className="mt-4 font-serif text-3xl text-charcoal-900">Your basket is empty</h1>
        <p className="mt-2 text-sm text-charcoal-500">
          Browse the catalogue and add products you'd like to enquire about.
        </p>
        <Link to="/shop" className="btn-primary mt-6">
          Start shopping
        </Link>
      </div>
    );
  }

  const lines = resolvedCart.map((l) => ({
    name: l.product.name,
    brand: l.product.brand,
    quantity: l.quantity,
    unitPrice: l.unitPrice,
  }));

  return (
    <div className="container-px mx-auto max-w-7xl py-10">
      <h1 className="font-serif text-4xl text-charcoal-900">Your basket</h1>
      <p className="mt-2 text-sm text-charcoal-500">
        This is a demonstration basket. Sending the order on WhatsApp is an enquiry, not a confirmed
        purchase.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* Items */}
        <div className="divide-y divide-charcoal-100 border-y border-charcoal-100">
          {resolvedCart.map((line) => (
            <div key={line.product.id} className="flex gap-4 py-5">
              <Link to={`/product/${line.product.id}`} className="shrink-0">
                <img
                  src={line.product.image}
                  alt={line.product.name}
                  className="h-24 w-20 object-cover"
                  loading="lazy"
                />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wide2 text-charcoal-400">
                      {line.product.brand}
                    </p>
                    <Link
                      to={`/product/${line.product.id}`}
                      className="font-serif text-base leading-snug text-charcoal-800 hover:text-sage-600"
                    >
                      {line.product.name}
                    </Link>
                  </div>
                  <button
                    onClick={() => removeFromCart(line.product.id)}
                    aria-label={`Remove ${line.product.name}`}
                    className="text-charcoal-400 hover:text-blush-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {!line.product.inStock && (
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-blush-500">
                    <AlertCircle className="h-3.5 w-3.5" /> Out of stock — confirm availability before ordering
                  </p>
                )}

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center border border-charcoal-100">
                    <button
                      onClick={() => setQuantity(line.product.id, line.quantity - 1)}
                      className="grid h-9 w-9 place-items-center text-charcoal-600 hover:bg-ivory-100"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm" aria-live="polite">
                      {line.quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(line.product.id, line.quantity + 1)}
                      className="grid h-9 w-9 place-items-center text-charcoal-600 hover:bg-ivory-100"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="text-right">
                    {line.unitPrice != null ? (
                      <>
                        <p className="text-xs text-charcoal-400">
                          {formatPrice(line.unitPrice)} each
                        </p>
                        <p className="text-sm font-medium text-charcoal-900">
                          {formatPrice(line.unitPrice * line.quantity)}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm italic text-charcoal-500">Price on enquiry</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="h-fit border border-charcoal-100 bg-white p-6 shadow-card">
          <h2 className="font-serif text-xl text-charcoal-900">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-charcoal-500">Items</dt>
              <dd className="text-charcoal-800">{resolvedCart.length}</dd>
            </div>
            <div className="flex justify-between border-t border-charcoal-100 pt-2">
              <dt className="text-charcoal-500">Subtotal (items only)</dt>
              <dd className="font-medium text-charcoal-900">
                {subtotal != null ? formatPrice(subtotal) : "Price on enquiry"}
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-charcoal-400">
            Delivery charges are not included and depend on your location. Confirm delivery fees on
            WhatsApp before ordering.
          </p>

          <div className="mt-5 space-y-3">
            <WhatsAppButton
              message={orderSummaryMessage(lines, subtotal)}
              label="Send order on WhatsApp"
              full
            />
            <Link to="/shop" className="btn-secondary w-full">
              Continue shopping
            </Link>
            <button
              onClick={clearCart}
              className="w-full text-center text-xs uppercase tracking-wide2 text-charcoal-400 hover:text-blush-500"
            >
              Clear basket
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
