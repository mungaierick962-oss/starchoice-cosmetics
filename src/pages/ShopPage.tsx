import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { Link } from "@/components/Link";
import { ProductCard } from "@/components/ProductCard";
import { useNav } from "@/context/NavContext";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { useSeo } from "@/lib/seo";
import { buildQuery } from "@/lib/router";

type SortKey = "newest" | "price-asc" | "price-desc" | "name-asc";
const PAGE_SIZE = 8;

export function ShopPage() {
  const { route, navigate } = useNav();
  const q = route.query.get("q") ?? "";
  const categoryParam = route.query.getAll("category");
  const brandParam = route.query.getAll("brand");
  const filterParam = route.query.get("filter"); // new | bestseller | offer
  const inStockOnly = route.query.get("availability") === "instock";
  const minPrice = route.query.get("min") ? Number(route.query.get("min")) : null;
  const maxPrice = route.query.get("max") ? Number(route.query.get("max")) : null;
  const sortParam = (route.query.get("sort") as SortKey) ?? "newest";

  const [search, setSearch] = useState(q);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // keep search input in sync when navigating via the header search
  useEffect(() => setSearch(q), [q]);
  // reset pagination when filters change
  useEffect(() => setVisible(PAGE_SIZE), [q, categoryParam.join(), brandParam.join(), filterParam, inStockOnly, minPrice, maxPrice, sortParam]);

  useSeo({
    title: "Shop All Products",
    description:
      "Browse the Starchoice Cosmetics catalogue. Filter by category, brand, price and availability. Enquire and order on WhatsApp.",
  });

  const activeBrands = useMemo(() => {
    const set = new Set(products.map((p) => p.brand));
    return brands.filter((b) => set.has(b.sourceName));
  }, []);

  function updateQuery(params: Record<string, string | string[] | undefined | null>) {
    const merged: Record<string, string | string[] | undefined> = {
      q: q || undefined,
      category: categoryParam.length ? categoryParam : undefined,
      brand: brandParam.length ? brandParam : undefined,
      filter: filterParam || undefined,
      availability: inStockOnly ? "instock" : undefined,
      min: minPrice != null ? String(minPrice) : undefined,
      max: maxPrice != null ? String(maxPrice) : undefined,
      sort: sortParam !== "newest" ? sortParam : undefined,
    };
    for (const [k, v] of Object.entries(params)) {
      merged[k] = v === null ? undefined : v;
    }
    navigate(`/shop${buildQuery(merged)}`);
  }

  function toggleArray(current: string[], value: string): string[] | undefined {
    const next = current.includes(value)
      ? current.filter((x) => x !== value)
      : [...current, value];
    return next.length ? next : undefined;
  }

  const filtered = useMemo(() => {
    let list = [...products];
    if (q) {
      const ql = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(ql) || p.brand.toLowerCase().includes(ql),
      );
    }
    if (categoryParam.length) {
      list = list.filter((p) => categoryParam.includes(p.category));
    }
    if (brandParam.length) {
      list = list.filter((p) => brandParam.includes(p.brand));
    }
    if (filterParam === "new") list = list.filter((p) => p.isNew);
    if (filterParam === "bestseller") list = list.filter((p) => p.isBestSeller);
    if (filterParam === "offer") list = list.filter((p) => p.isOnOffer);
    if (inStockOnly) list = list.filter((p) => p.inStock);
    if (minPrice != null) list = list.filter((p) => p.price != null && p.price >= minPrice);
    if (maxPrice != null) list = list.filter((p) => p.price != null && p.price <= maxPrice);

    switch (sortParam) {
      case "price-asc":
        list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
        break;
      case "price-desc":
        list.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return list;
  }, [q, categoryParam, brandParam, filterParam, inStockOnly, minPrice, maxPrice, sortParam]);

  const shown = filtered.slice(0, visible);

  const hasActiveFilters =
    !!q ||
    categoryParam.length > 0 ||
    brandParam.length > 0 ||
    !!filterParam ||
    inStockOnly ||
    minPrice != null ||
    maxPrice != null;

  function clearAll() {
    setSearch("");
    navigate("/shop");
  }

  return (
    <div className="container-px mx-auto max-w-7xl py-10">
      <div className="mb-6">
        <p className="eyebrow mb-2">The catalogue</p>
        <h1 className="font-serif text-4xl text-charcoal-900">Shop all products</h1>
        <p className="mt-2 text-sm text-charcoal-500">
          {filtered.length} of {products.length} demonstration products. The full store catalogue is
          not yet imported.
        </p>
      </div>

      {/* Search + sort row */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateQuery({ q: search.trim() || null });
          }}
          className="relative flex-1 max-w-md"
        >
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products or brands…"
            className="input pl-9"
          />
        </form>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="btn-secondary lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
          <label className="sr-only" htmlFor="sort">Sort by</label>
          <select
            id="sort"
            value={sortParam}
            onChange={(e) => updateQuery({ sort: e.target.value })}
            className="input w-auto"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name-asc">Name: A–Z</option>
          </select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar filters (desktop + mobile drawer) */}
        <FilterPanel
          className={`${
            drawerOpen ? "block" : "hidden"
          } lg:block fixed inset-0 z-50 overflow-auto bg-ivory-50 p-5 lg:static lg:z-auto lg:bg-transparent lg:p-0`}
          onClose={() => setDrawerOpen(false)}
          categoryParam={categoryParam}
          brandParam={brandParam}
          inStockOnly={inStockOnly}
          minPrice={minPrice}
          maxPrice={maxPrice}
          activeBrands={activeBrands}
          toggleCategory={(c) => updateQuery({ category: toggleArray(categoryParam, c) })}
          toggleBrand={(b) => updateQuery({ brand: toggleArray(brandParam, b) })}
          setStock={(v) => updateQuery({ availability: v ? "instock" : null })}
          setPrice={(min, max) => updateQuery({ min: min != null ? String(min) : null, max: max != null ? String(max) : null })}
          clearAll={clearAll}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Results */}
        <div>
          {shown.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="font-serif text-2xl text-charcoal-700">No products found</p>
              <p className="mt-2 text-sm text-charcoal-500">
                Try adjusting your filters or search terms.
              </p>
              {hasActiveFilters && (
                <button onClick={clearAll} className="btn-secondary mt-5">
                  Clear all filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 xl:grid-cols-4">
                {shown.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {visible < filtered.length && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className="btn-secondary"
                  >
                    Load more
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface FilterPanelProps {
  className: string;
  onClose: () => void;
  categoryParam: string[];
  brandParam: string[];
  inStockOnly: boolean;
  minPrice: number | null;
  maxPrice: number | null;
  activeBrands: typeof brands;
  toggleCategory: (c: string) => void;
  toggleBrand: (b: string) => void;
  setStock: (v: boolean) => void;
  setPrice: (min: number | null, max: number | null) => void;
  clearAll: () => void;
  hasActiveFilters: boolean;
}

function FilterPanel(props: FilterPanelProps) {
  return (
    <aside className={props.className} aria-label="Filters">
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <h2 className="font-serif text-xl">Filters</h2>
        <button onClick={props.onClose} aria-label="Close filters">
          <X className="h-5 w-5" />
        </button>
      </div>

      {props.hasActiveFilters && (
        <button onClick={props.clearAll} className="mb-4 text-xs uppercase tracking-wide2 text-blush-400 hover:text-blush-500">
          Clear all filters
        </button>
      )}

      <FilterGroup title="Category">
        {categories.map((c) => (
          <CheckRow
            key={c.slug}
            checked={props.categoryParam.includes(c.slug)}
            onChange={() => props.toggleCategory(c.slug)}
            label={c.name}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Brand">
        <div className="max-h-56 overflow-auto pr-1">
          {props.activeBrands.map((b) => (
            <CheckRow
              key={b.id}
              checked={props.brandParam.includes(b.sourceName)}
              onChange={() => props.toggleBrand(b.sourceName)}
              label={b.displayName}
            />
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price (KSh)">
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            placeholder="Min"
            defaultValue={props.minPrice ?? ""}
            onBlur={(e) => {
              const v = e.target.value ? Number(e.target.value) : null;
              props.setPrice(v, props.maxPrice);
            }}
            className="input py-2"
          />
          <span className="text-charcoal-400">–</span>
          <input
            type="number"
            min={0}
            placeholder="Max"
            defaultValue={props.maxPrice ?? ""}
            onBlur={(e) => {
              const v = e.target.value ? Number(e.target.value) : null;
              props.setPrice(props.minPrice, v);
            }}
            className="input py-2"
          />
        </div>
      </FilterGroup>

      <FilterGroup title="Availability">
        <CheckRow
          checked={props.inStockOnly}
          onChange={() => props.setStock(!props.inStockOnly)}
          label="In stock only"
        />
      </FilterGroup>

      <div className="hidden lg:block">
        <Link to="/categories" className="text-xs uppercase tracking-wide2 text-sage-600 hover:text-sage-700">
          Browse all categories
        </Link>
      </div>
    </aside>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="label">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function CheckRow({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-charcoal-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-sage-500"
      />
      {label}
    </label>
  );
}

