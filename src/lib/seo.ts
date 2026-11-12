import { useEffect } from "react";
import { siteConfig } from "@/config/site";

// Lightweight document head manager for SEO and social metadata.
interface SeoInput {
  title: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  image?: string;
}

export function useSeo({ title, description, canonical, ogType, image }: SeoInput) {
  useEffect(() => {
    const fullTitle = `${title} — ${siteConfig.name}`;
    document.title = fullTitle;

    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    if (description) setMeta("description", description);

    setMeta("og:title", fullTitle, "property");
    setMeta("og:type", ogType ?? "website", "property");
    if (description) setMeta("og:description", description, "property");
    setMeta("og:site_name", siteConfig.name, "property");
    if (image) setMeta("og:image", image, "property");
    setMeta("twitter:card", "summary_large_image");
    if (description) setMeta("twitter:description", description);
    setMeta("twitter:title", fullTitle);

    if (canonical) {
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = canonical;
    }
  }, [title, description, canonical, ogType, image]);
}
