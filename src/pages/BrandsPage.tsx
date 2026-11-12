import { useMemo, useState } from "react";
import { Link } from "@/components/Link";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { useSeo } from "@/lib/seo";

// Verified product counts come only from the demonstration catalogue.
// Brands with no products show "—" instead of a fake number.
export function BrandsPage() {
  useSeo({
    title: "Brands",
    description:
      "An alphabetical directory of beauty brands available at Starchoice Cosmetics. Transcribed from the retailer's published brand listing.",
  });

  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      map.set(p.brand, (map.get(p.brand) ?? 0) + 1);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const list = [...brands].sort((a, b) =>
      a.displayName.localeCompare(b.displayName, "en", { sensitivity: "base" }),
    );
    if (!q) return list;
    return list.filter(
      (b) =>
        b.displayName.toLowerCase().includes(q) || b.sourceName.toLowerCase().includes(q),
    );
  }, [query]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof brands>();
    for (const b of filtered) {
      const letter = b.displayName[0]?.toUpperCase() ?? "#";
      const arr = map.get(letter) ?? [];
      arr.push(b);
      map.set(letter, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="container-px mx-auto max-w-7xl py-12">
      <p className="eyebrow mb-2">Trusted names</p>
      <h1 className="font-serif text-4xl text-charcoal-900 sm:text-5xl">Brand directory</h1>
      <p className="mt-3 max-w-2xl text-sm text-charcoal-500">
        An alphabetical directory transcribed from the retailer's published brand listing. Some
        entries may be duplicates, spelling variants, or brands with no listed products. Only
        verified product counts are shown.
      </p>

      <div className="mt-6 max-w-md">
        <label className="sr-only" htmlFor="brand-search">Search brands</label>
        <input
          id="brand-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search brands…"
          className="input"
        />
      </div>

      <div className="mt-10 space-y-10">
        {grouped.map(([letter, group]) => (
          <section key={letter}>
            <h2 className="mb-4 font-serif text-2xl text-charcoal-700">{letter}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {group.map((b) => {
                const count = counts.get(b.sourceName) ?? 0;
                return (
                  <Link
                    key={b.id}
                    to={`/shop?brand=${encodeURIComponent(b.sourceName)}`}
                    className="group flex items-center justify-between border border-charcoal-100 bg-white px-4 py-3 shadow-card transition hover:border-charcoal-400"
                  >
                    <span className="text-sm text-charcoal-700 group-hover:text-charcoal-900">
                      {b.displayName}
                    </span>
                    <span className="text-xs text-charcoal-400">
                      {count > 0 ? `${count}` : "—"}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-charcoal-500">No brands match “{query}”.</p>
        )}
      </div>
    </div>
  );
}
