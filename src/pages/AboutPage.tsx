import { Sparkles, MapPin, Phone, MessageCircle } from "lucide-react";
import { Link } from "@/components/Link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { generalEnquiryMessage } from "@/lib/whatsapp";
import { useSeo } from "@/lib/seo";

const ABOUT_IMG =
  "https://images.pexels.com/photos/3373738/pexels-photo-3373738.jpeg?auto=compress&cs=tinysrgb&w=1200";
const DETAIL_IMG =
  "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=900";

export function AboutPage() {
  useSeo({
    title: "About Us",
    description:
      "Starchoice Cosmetics is a destination for beauty and skincare products. This is an independent demonstration prototype.",
  });

  return (
    <div>
      <section className="relative overflow-hidden bg-ivory-100">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-8 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <p className="eyebrow mb-3">About</p>
            <h1 className="font-serif text-4xl leading-tight text-charcoal-900 sm:text-5xl">
              A destination for beauty & skincare
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal-600">
              Starchoice Cosmetics is a beauty and skincare retailer based in Kiambu, Kenya, offering
              a curated range of products across skincare, makeup, haircare, bodycare and fragrance.
            </p>
          </div>
          <div>
            <img
              src={ABOUT_IMG}
              alt="Assorted beauty and skincare products arranged on a soft neutral surface."
              loading="eager"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="max-w-prose">
            <h2 className="font-serif text-3xl text-charcoal-900">What we offer</h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-600">
              Our shelves carry trusted names in beauty — from everyday skincare essentials to
              targeted treatments and finishing fragrance. We aim to make catalogue navigation
              effortless and to help every customer choose with confidence.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
              You can browse the catalogue, save favourites, and reach out on WhatsApp before you
              order, so you never have to guess.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: Sparkles, title: "Curated range", text: "Skincare, makeup, haircare, bodycare and fragrance." },
                { icon: MapPin, title: "Local presence", text: "Based in Kiambu, serving customers across Kenya." },
                { icon: Phone, title: "Friendly support", text: "Reach us Mon–Fri, 9am–6pm East Africa Time." },
                { icon: MessageCircle, title: "Guided shopping", text: "Enquire before you order, on WhatsApp." },
              ].map((f) => (
                <div key={f.title} className="border border-charcoal-100 bg-white p-5 shadow-card">
                  <f.icon className="h-5 w-5 text-sage-500" />
                  <h3 className="mt-3 text-sm font-medium text-charcoal-800">{f.title}</h3>
                  <p className="mt-1 text-xs text-charcoal-500">{f.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src={DETAIL_IMG}
              alt="Close-up of skincare products on a clean surface."
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-16">
        <div className="container-px mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl text-charcoal-900">Visit or get in touch</h2>
          <p className="mt-3 text-sm text-charcoal-600">
            {siteConfig.contact.addressLines.join(", ")}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <WhatsAppButton message={generalEnquiryMessage()} label="Message us" />
            <Link to="/contact" className="btn-secondary">Contact page</Link>
          </div>
        </div>
      </section>

      <p className="container-px mx-auto max-w-3xl pt-10 text-center text-xs text-charcoal-400">
        {siteConfig.disclaimer} Business details shown here are reference information pending
        verification and authorisation.
      </p>
    </div>
  );
}
