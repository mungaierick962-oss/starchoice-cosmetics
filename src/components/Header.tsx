import { useEffect, useState } from "react";
import { Menu, Search, User, Heart, ShoppingBag, X } from "lucide-react";
import { Link } from "@/components/Link";
import { useNav } from "@/context/NavContext";
import { useShop } from "@/context/ShopContext";
import { siteConfig } from "@/config/site";

const navLinks = [
  { label: "Shop All", to: "/shop" },
  { label: "Categories", to: "/categories" },
  { label: "Brands", to: "/brands" },
  { label: "New Arrivals", to: "/shop?filter=new" },
  { label: "Best Sellers", to: "/shop?filter=bestseller" },
  { label: "Offers", to: "/shop?filter=offer" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const { route, navigate } = useNav();
  const { cartCount, wishlist } = useShop();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [route.path]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  return (
    <header className="sticky top-0 z-40 bg-ivory-50/95 backdrop-blur supports-[backdrop-filter]:bg-ivory-50/80">
      {/* Announcement bar */}
      <div className="bg-charcoal-900 text-ivory-100">
        <p className="container-px py-2 text-center text-xs tracking-wide2">
          {siteConfig.announcement}
        </p>
      </div>

      {/* Main header */}
      <div className="border-b border-charcoal-100">
        <div className="container-px mx-auto flex max-w-7xl items-center justify-between gap-4 py-4">
          <button
            type="button"
            className="lg:hidden text-charcoal-700"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link to="/" className="font-serif text-2xl font-semibold tracking-tight text-charcoal-900">
            Starchoice
            <span className="text-sage-500">.</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-xs uppercase tracking-wide2 text-charcoal-600 transition hover:text-charcoal-900"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search"
              className="text-charcoal-700 transition hover:text-charcoal-900"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link to="/wishlist" aria-label="Wishlist" className="relative text-charcoal-700 hover:text-charcoal-900">
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-blush-400 px-1 text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" aria-label="Basket" className="relative text-charcoal-700 hover:text-charcoal-900">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-sage-500 px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/contact" aria-label="Account" className="hidden sm:block text-charcoal-700 hover:text-charcoal-900">
              <User className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-charcoal-100 bg-ivory-50 animate-fade-in">
            <form onSubmit={submitSearch} className="container-px mx-auto max-w-7xl py-3">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-charcoal-400" />
                <input
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products or brands…"
                  className="w-full bg-transparent py-2 text-sm text-charcoal-800 placeholder:text-charcoal-400 focus:outline-none"
                />
                <button type="submit" className="btn-primary text-xs">Search</button>
              </div>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <nav className="lg:hidden border-t border-charcoal-100 bg-ivory-50 animate-fade-in" aria-label="Mobile">
            <ul className="container-px mx-auto max-w-7xl py-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="block py-2.5 text-sm text-charcoal-700 hover:text-charcoal-900"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/faq" className="block py-2.5 text-sm text-charcoal-700 hover:text-charcoal-900">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="block py-2.5 text-sm text-charcoal-700 hover:text-charcoal-900">
                  Shipping
                </Link>
              </li>
              <li>
                <Link to="/returns" className="block py-2.5 text-sm text-charcoal-700 hover:text-charcoal-900">
                  Returns
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
