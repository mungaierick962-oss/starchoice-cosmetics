import { ArrowRight, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "@/components/Link";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductImage } from "@/components/ProductImage";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { useSeo } from "@/lib/seo";
import { generalEnquiryMessage } from "@/lib/whatsapp";

const HERO_IMG =
  "https://images.pexels.com/photos/3373738/pexels-photo-3373738.jpeg?auto=compress&cs=tinysrgb&w=1400";

const featuredBrands = [
  "CeraVe",
  "The Ordinary",
  "Shea Moisture",
  "L'Oréal",
  "Some By Mi",
  "Cantu",
  "Mielle",
  "La Roche-Posay",
];

export function HomePage() {
  useSeo({
    title: "Beauty & Skincare, Thoughtfully Chosen",
    description:
      "Starchoice Cosmetics — a curated beauty and skincare shop. Skincare, makeup, haircare, bodycare and fragrance. Enquire and order on WhatsApp.",
    image: HERO_IMG,
  });

  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const offers = products.filter((p) => p.isOnOffer).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ivory-100">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-0 lg:grid-cols-2">
          <div className="order-2 px-1 py-12 lg:order-1 lg:px-10 lg:py-24 animate-fade-up">
            <p className="eyebrow mb-4">Independent demonstration prototype</p>
            <h1 className="font-serif text-4xl leading-tight text-charcoal-900 sm:text-5xl lg:text-6xl">
              Beauty & skincare,<br />thoughtfully chosen.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal-600">
              Discover skincare, makeup, haircare and fragrance from brands you trust —
              with friendly guidance before you order.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary">
                Shop now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/categories" className="btn-secondary">
                Browse categories
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <ProductImage
              src={HERO_IMG}
              alt="Beauty and skincare products arranged elegantly on a soft neutral surface."
              verified={false}
              loading="eager"
              className="aspect-[4/5] w-full lg:aspect-[5/6]"
              imgClassName="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-charcoal-100 bg-ivory-50">
        <div className="container-px mx-auto max-w-7xl grid gap-6 py-6 sm:grid-cols-3">
          {[
            { icon: Sparkles, title: "Curated brands", text: "A focused range of trusted beauty names." },
            { icon: ShieldCheck, title: "Guided shopping", text: "Enquire before you order, on WhatsApp." },
            { icon: Truck, title: "Local support", text: "Kenya-based customer care, Mon–Fri." },
          ].map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <f.icon className="mt-0.5 h-5 w-5 text-sage-500" />
              <div>
                <p className="text-sm font-medium text-charcoal-800">{f.title}</p>
                <p className="text-xs text-charcoal-500">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-px mx-auto max-w-7xl py-16">
        <SectionHeading
          eyebrow="Explore"
          title="Shop by category"
          link={<Link to="/categories" className="text-xs uppercase tracking-wide2 text-sage-600 hover:text-sage-700">View all</Link>}
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.slice(0, 6).map((c) => (
            <Link key={c.slug} to={`/shop?category=${c.slug}`} className="group block">
              <ProductImage
                src={c.image}
                alt={c.imageAlt}
                className="aspect-square w-full"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <p className="mt-2 text-center text-sm font-medium text-charcoal-700 group-hover:text-charcoal-900">
                {c.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="bg-ivory-100 py-16">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Just in"
            title="New arrivals"
            link={<Link to="/shop?filter=new" className="text-xs uppercase tracking-wide2 text-sage-600 hover:text-sage-700">See more</Link>}
          />
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="container-px mx-auto max-w-7xl py-16">
        <SectionHeading
          eyebrow="Loved by customers"
          title="Best sellers"
          link={<Link to="/shop?filter=bestseller" className="text-xs uppercase tracking-wide2 text-sage-600 hover:text-sage-700">See more</Link>}
        />
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Editorial collection banner */}
      <section className="container-px mx-auto max-w-7xl py-4">
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { slug: "skincare", title: "Skincare", text: "Build your daily ritual." },
            { slug: "makeup", title: "Makeup", text: "Finish with confidence." },
            { slug: "fragrance", title: "Fragrance", text: "Leave a lasting impression." },
          ].map((b) => {
            const cat = categories.find((c) => c.slug === b.slug)!;
            return (
              <Link key={b.slug} to={`/shop?category=${b.slug}`} className="group relative block overflow-hidden">
                <ProductImage
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="aspect-[16/10] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent" />
                <div className="absolute bottom-0 p-5 text-ivory-50">
                  <p className="font-serif text-xl">{b.title}</p>
                  <p className="text-xs opacity-80">{b.text}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Special offers */}
      {offers.length > 0 && (
        <section className="container-px mx-auto max-w-7xl py-16">
          <SectionHeading
            eyebrow="Save"
            title="Special offers"
            link={<Link to="/shop?filter=offer" className="text-xs uppercase tracking-wide2 text-sage-600 hover:text-sage-700">See more</Link>}
          />
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {offers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Featured brands */}
      <section className="bg-ivory-100 py-16">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Trusted names"
            title="Featured brands"
            link={<Link to="/brands" className="text-xs uppercase tracking-wide2 text-sage-600 hover:text-sage-700">All brands</Link>}
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {featuredBrands.map((b) => (
              <div key={b} className="flex h-16 items-center justify-center bg-white text-center text-sm font-medium text-charcoal-600 shadow-card">
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="bg-sage-50 px-6 py-12 text-center sm:px-12">
          <h2 className="font-serif text-3xl text-charcoal-900">Not sure what to choose?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal-600">
            Message us on WhatsApp and we'll help you find the right product for your skin and hair.
          </p>
          <div className="mt-6 flex justify-center">
            <WhatsAppButton message={generalEnquiryMessage()} label="Chat with us" />
          </div>
        </div>
      </section>
    </div>
  );
}
