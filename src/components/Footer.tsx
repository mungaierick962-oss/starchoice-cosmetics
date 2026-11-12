import { MessageCircle, Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { Link } from "@/components/Link";
import { siteConfig } from "@/config/site";
import { whatsappUrl, generalEnquiryMessage } from "@/lib/whatsapp";

const shopLinks = [
  { label: "Shop All", to: "/shop" },
  { label: "Categories", to: "/categories" },
  { label: "Brands", to: "/brands" },
  { label: "New Arrivals", to: "/shop?filter=new" },
  { label: "Best Sellers", to: "/shop?filter=bestseller" },
  { label: "Offers", to: "/shop?filter=offer" },
];

const supportLinks = [
  { label: "FAQ", to: "/faq" },
  { label: "Shipping", to: "/shipping" },
  { label: "Returns", to: "/returns" },
  { label: "Contact", to: "/contact" },
  { label: "About Us", to: "/about" },
  { label: "Wishlist", to: "/wishlist" },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-charcoal-100 bg-ivory-100">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="font-serif text-2xl font-semibold text-charcoal-900">
              Starchoice<span className="text-sage-500">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal-500">
              {siteConfig.tagline}
            </p>
            <div className="mt-4 flex gap-3">
              <a href={siteConfig.social.instagram} aria-label="Instagram" className="text-charcoal-500 hover:text-charcoal-900">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={siteConfig.social.facebook} aria-label="Facebook" className="text-charcoal-500 hover:text-charcoal-900">
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={whatsappUrl(generalEnquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-charcoal-500 hover:text-charcoal-900"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="label">Shop</h3>
            <ul className="space-y-2">
              {shopLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-charcoal-600 hover:text-charcoal-900">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label">Support</h3>
            <ul className="space-y-2">
              {supportLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-charcoal-600 hover:text-charcoal-900">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label">Contact</h3>
            <ul className="space-y-3 text-sm text-charcoal-600">
              <li>
                <a href={`tel:${siteConfig.contact.phone}`} className="flex items-start gap-2 hover:text-charcoal-900">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(generalEnquiryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-charcoal-900"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-start gap-2 hover:text-charcoal-900">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {siteConfig.contact.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-charcoal-100 pt-6">
          <p className="text-xs text-charcoal-400">{siteConfig.disclaimer}</p>
          <p className="mt-2 text-xs text-charcoal-400">
            Product data and imagery in this prototype are unverified samples and must be confirmed before launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
