import { Heart } from "lucide-react";
import { Link } from "@/components/Link";
import { ProductCard } from "@/components/ProductCard";
import { useShop } from "@/context/ShopContext";
import { useSeo } from "@/lib/seo";
import { productMap } from "@/data/products";

export function WishlistPage() {
  const { wishlist } = useShop();
  const items = wishlist
    .map((id) => productMap[id])
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  useSeo({
    title: "Wishlist",
    description: "Your saved products. Your wishlist is stored in your browser only.",
  });

  return (
    <div className="container-px mx-auto max-w-7xl py-10">
      <h1 className="font-serif text-4xl text-charcoal-900">Your wishlist</h1>
      <p className="mt-2 text-sm text-charcoal-500">
        Saved here in your browser only. Because this prototype has no accounts, your wishlist
        stays on this device and is lost if you clear browser storage.
      </p>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <Heart className="mx-auto h-10 w-10 text-charcoal-400" />
          <h2 className="mt-4 font-serif text-2xl text-charcoal-700">No saved products yet</h2>
          <p className="mt-2 text-sm text-charcoal-500">
            Tap the heart on any product to save it for later.
          </p>
          <Link to="/shop" className="btn-primary mt-6">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
