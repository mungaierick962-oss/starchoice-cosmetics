import { useMemo, useState } from "react";
import { ChevronDown, Search, Link as LinkIcon } from "lucide-react";
import { Link } from "@/components/Link";
import { faqGroups } from "@/data/faq";
import { useSeo } from "@/lib/seo";

export function FaqPage() {
  useSeo({
    title: "FAQ",
    description:
      "Frequently asked questions about shopping, products, payments, shipping, returns and privacy at Starchoice Cosmetics.",
  });

  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return faqGroups;
    return faqGroups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (i) => i.q.toLowerCase().includes(q) || i.a.toLowerCase().includes(q),
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [query]);

  const totalItems = faqGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="container-px mx-auto max-w-4xl py-12">
      <p className="eyebrow mb-2">Help centre</p>
      <h1 className="font-serif text-4xl text-charcoal-900 sm:text-5xl">Frequently asked questions</h1>
      <p className="mt-3 text-sm text-charcoal-500">
        {totalItems} questions across {faqGroups.length} topics. Where a policy is not yet verified,
        the answer points you to our team to confirm.
      </p>

      <div className="mt-6 relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" />
        <label className="sr-only" htmlFor="faq-search">Search questions</label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions…"
          className="input pl-9"
        />
      </div>

      <div className="mt-10 space-y-10">
        {filtered.map((group) => (
          <section key={group.id}>
            <h2 className="mb-4 font-serif text-2xl text-charcoal-800">{group.title}</h2>
            <div className="divide-y divide-charcoal-100 border-y border-charcoal-100">
              {group.items.map((item, idx) => {
                const id = `${group.id}-${idx}`;
                const open = openId === id;
                return (
                  <div key={id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`${id}-panel`}
                        onClick={() => setOpenId(open ? null : id)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      >
                        <span className="text-sm font-medium text-charcoal-800">{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-charcoal-400 transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    <div
                      id={`${id}-panel`}
                      hidden={!open}
                      className="pb-4 pr-8 text-sm leading-relaxed text-charcoal-600"
                    >
                      <p>{item.a}</p>
                      {item.placeholder && (
                        <p className="mt-2 inline-block bg-ivory-100 px-2 py-1 text-[11px] uppercase tracking-wide2 text-charcoal-400">
                          Placeholder — to be completed before launch
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-charcoal-500">
            No questions match “{query}”. Try a different term or{" "}
            <Link to="/contact" className="text-sage-600 underline">contact us</Link>.
          </p>
        )}
      </div>

      <div className="mt-12 border-t border-charcoal-100 pt-8">
        <h2 className="font-serif text-2xl text-charcoal-900">Still need help?</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/contact" className="btn-secondary">
            <LinkIcon className="h-4 w-4" /> Contact page
          </Link>
          <Link to="/shipping" className="btn-secondary">Shipping</Link>
          <Link to="/returns" className="btn-secondary">Returns</Link>
        </div>
      </div>
    </div>
  );
}
