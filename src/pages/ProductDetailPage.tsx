import { useEffect, useState } from "react";
import { Minus, Plus, Heart, ShoppingBag, ArrowLeft, ChevronRight, AlertCircle } from "lucide-react";
import { Link } from "@/components/Link";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useNav } from "@/context/NavContext";
import { useShop } from "@/context/ShopContext";
import { productMap, products } from "@/data/products";
import { categoryMap } from "@/data/categories";
import { formatPrice } from "@/config/site";
import { productEnquiryMessage } from "@/lib/whatsapp";
import { useSeo } from "@/lib/seo";

export function ProductDetailPage({ id }: { id: string }) {
  const product = productMap[id];
  const { addToCart, toggleWishlist, isWished } = useShop();
  const { navigate } = useNav();
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState<string | undefined>(product?.variants?.[0]?.value);

  useSeo({
    title: product ? `${product.name} — ${product.brand}` : "Product not found",
    description: product?.description,
    image: product?.image,
    ogType: "product",
  });

  useEffect(() => {
    setQty(1);
    setVariant(product?.variants?.[0]?.value);
  }, [id, product]);

  if (!product) {
    return (
      <div className="container-px mx-auto max-w-3xl py-20 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-charcoal-400" />
        <h1 className="mt-4 font-serif text-3xl text-charcoal-900">Product not found</h1>
        <p className="mt-2 text-sm text-charcoal-500">
          This product may have been removed or the link is incorrect.
        </p>
        <Link to="/shop" className="btn-primary mt-6">
          Back to shop
        </Link>
      </div>
    );
  }

  const category = categoryMap[product.category];
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id && p.inStock)
    .slice(0, 4);
  const wished = isWished(product.id);

  const breadcrumb = (
    <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-xs text-charcoal-500">
      <Link to="/" className="hover:text-charcoal-900">Home</Link>
      <ChevronRight className="h-3 w-3" />
      <Link to="/shop" className="hover:text-charcoal-900">Shop</Link>
      {category && (
        <>
          <ChevronRight className="h-3 w-3" />
          <Link to={`/shop?category=${category.slug}`} className="hover:text-charcoal-900">
            {category.name}
          </Link>
        </>
      )}
      <ChevronRight className="h-3 w-3" />
      <span className="truncate text-charcoal-700">{product.name}</span>
    </nav>
  );

  return (
    <div className="container-px mx-auto max-w-7xl py-10">
      {breadcrumb}
      <button
        onClick={() => navigate("/shop")}
        className="mb-6 inline-flex items-center gap-1 text-xs uppercase tracking-wide2 text-charcoal-500 hover:text-charcoal-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to shop
      </button>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <ProductImage
            src={product.image}
            alt={product.name}
            verified={product.imageVerified}
            loading="eager"
            className="aspect-square w-full"
            imgClassName="object-cover"
          />
          {!product.imageVerified && (
            <p className="mt-2 text-xs text-charcoal-400">
              Image shown is a neutral placeholder and not the authentic product photograph —
              flagged for replacement before launch.
            </p>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-xs uppercase tracking-wide2 text-charcoal-400">{product.brand}</p>
          <h1 className="mt-1 font-serif text-3xl leading-tight text-charcoal-900 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            {product.price != null ? (
              <>
                <span className="text-2xl font-medium text-charcoal-900">
                  {formatPrice(product.price)}
                </span>
                {product.isOnOffer && product.originalPrice && (
                  <span className="text-base text-charcoal-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-xl italic text-charcoal-500">Price on enquiry</span>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2">
            {product.inStock ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-sage-600">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-500" /> In stock
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-blush-500">
                <span className="h-1.5 w-1.5 rounded-full bg-blush-400" /> Out of stock
              </span>
            )}
            {product.sku && <span className="text-xs text-charcoal-400">SKU: {product.sku}</span>}
          </div>

          <p className="mt-5 max-w-prose text-sm leading-relaxed text-charcoal-600">
            {product.description}
          </p>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mt-6">
              <p className="label">{product.variants[0].name}</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.value}
                    onClick={() => setVariant(v.value)}
                    className={`border px-4 py-2 text-sm transition ${
                      variant === v.value
                        ? "border-charcoal-900 bg-charcoal-900 text-ivory-50"
                        : "border-charcoal-100 bg-white text-charcoal-700 hover:border-charcoal-400"
                    }`}
                  >
                    {v.value}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + add */}
          {product.inStock && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center border border-charcoal-100">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid h-11 w-11 place-items-center text-charcoal-600 hover:bg-ivory-100"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm" aria-live="polite">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="grid h-11 w-11 place-items-center text-charcoal-600 hover:bg-ivory-100"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => addToCart(product.id, qty)}
                className="btn-primary flex-1 sm:flex-none"
              >
                <ShoppingBag className="h-4 w-4" /> Add to basket
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={wished}
                className="btn-secondary"
              >
                <Heart className={`h-4 w-4 ${wished ? "fill-blush-400 text-blush-400" : ""}`} />
                {wished ? "Saved" : "Save"}
              </button>
            </div>
          )}

          {/* WhatsApp */}
          <div className="mt-6 border-t border-charcoal-100 pt-6">
            <WhatsAppButton
              message={productEnquiryMessage(product.name, product.brand)}
              label="Enquire about this product"
              full
            />
            <p className="mt-2 text-xs text-charcoal-400">
              This opens WhatsApp with a pre-filled message. It does not confirm an order or reserve stock.
            </p>
          </div>

          {/* Meta */}
          <dl className="mt-8 space-y-2 border-t border-charcoal-100 pt-6 text-xs text-charcoal-500">
            <div className="flex gap-2"><dt className="w-24 text-charcoal-400">Category</dt><dd>{category?.name ?? product.category}</dd></div>
            <div className="flex gap-2"><dt className="w-24 text-charcoal-400">Brand</dt><dd>{product.brand}</dd></div>
            {variant && <div className="flex gap-2"><dt className="w-24 text-charcoal-400">Variant</dt><dd>{variant}</dd></div>}
            <div className="flex gap-2"><dt className="w-24 text-charcoal-400">Source</dt><dd>{product.source}</dd></div>
            <div className="flex gap-2"><dt className="w-24 text-charcoal-400">Verified</dt><dd>{product.lastVerified}</dd></div>
          </dl>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-serif text-2xl text-charcoal-900">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
