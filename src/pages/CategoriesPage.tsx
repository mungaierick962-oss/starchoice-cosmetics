import { Link } from "@/components/Link";
import { ProductImage } from "@/components/ProductImage";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { useSeo } from "@/lib/seo";

export function CategoriesPage() {
  useSeo({
    title: "Categories",
    description:
      "Browse beauty categories at Starchoice Cosmetics — skincare, makeup, haircare, bodycare, footcare, fragrance, kids range, wash and body butter.",
  });

  const counts = categories.map((c) => ({
    category: c,
    count: products.filter((p) => p.category === c.slug).length,
  }));

  return (
    <div className="container-px mx-auto max-w-7xl py-12">
      <p className="eyebrow mb-2">Find your routine</p>
      <h1 className="font-serif text-4xl text-charcoal-900 sm:text-5xl">Shop by category</h1>
      <p className="mt-3 max-w-xl text-sm text-charcoal-500">
        Explore our range across skincare, makeup, haircare and more. Category counts reflect the
        current demonstration catalogue only.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {counts.map(({ category, count }) => (
          <Link key={category.slug} to={`/shop?category=${category.slug}`} className="group block">
            <div className="relative overflow-hidden">
              <ProductImage
                src={category.image}
                alt={category.imageAlt}
                className="aspect-[16/11] w-full"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/55 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5 text-ivory-50">
                <h2 className="font-serif text-2xl">{category.name}</h2>
                <p className="mt-1 text-xs opacity-85">{category.blurb}</p>
                <p className="mt-2 text-[11px] uppercase tracking-wide2 opacity-70">
                  {count} {count === 1 ? "product" : "products"}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
