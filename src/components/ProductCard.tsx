import { Heart, ShoppingBag } from "lucide-react";
import { Link } from "@/components/Link";
import { ProductImage } from "@/components/ProductImage";
import { formatPrice } from "@/config/site";
import { useShop } from "@/context/ShopContext";
import type { Product } from "@/types/catalog";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWished, lastAdded } = useShop();
  const wished = isWished(product.id);
  const justAdded = lastAdded === product.id;

  return (
    <div className="group flex flex-col">
      <div className="relative">
        <Link to={`/product/${product.id}`} className="block">
          <ProductImage
            src={product.image}
            alt={product.name}
            verified={product.imageVerified}
            loading="lazy"
            className="aspect-[3/4] w-full"
            imgClassName="transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        <button
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-ivory-50/90 text-charcoal-700 backdrop-blur transition hover:bg-white"
        >
          <Heart className={`h-4 w-4 ${wished ? "fill-blush-400 text-blush-400" : ""}`} />
        </button>
        {product.isOnOffer && product.originalPrice && (
          <span className="absolute left-2 top-2 bg-blush-400 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide2 text-white">
            Offer
          </span>
        )}
        {!product.inStock && (
          <span className="absolute left-2 top-2 bg-charcoal-700 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide2 text-ivory-50">
            Out of stock
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[11px] uppercase tracking-wide2 text-charcoal-400">{product.brand}</p>
        <Link
          to={`/product/${product.id}`}
          className="mt-1 line-clamp-2 font-serif text-base leading-snug text-charcoal-800 transition hover:text-sage-600"
        >
          {product.name}
        </Link>
        <div className="mt-2 flex items-center gap-2">
          {product.price != null ? (
            <>
              <span className="text-sm font-medium text-charcoal-800">
                {formatPrice(product.price)}
              </span>
              {product.isOnOffer && product.originalPrice && (
                <span className="text-xs text-charcoal-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </>
          ) : (
            <span className="text-sm italic text-charcoal-500">Price on enquiry</span>
          )}
        </div>

        <div className="mt-auto pt-3">
          {product.inStock ? (
            <button
              type="button"
              onClick={() => addToCart(product.id)}
              className={`btn-secondary w-full text-xs ${
                justAdded ? "bg-sage-100 text-sage-600 border-sage-200" : ""
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {justAdded ? "Added" : "Add to basket"}
            </button>
          ) : (
            <Link
              to={`/product/${product.id}`}
              className="btn-secondary w-full text-xs opacity-80"
            >
              View details
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
