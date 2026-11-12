import { useEffect, useState, useCallback } from "react";

// Minimal hash-based router. Routes are encoded as #/path?query. We use the
// hash so the prototype works on any static host without server rewrites.

export interface Route {
  path: string; // e.g. "/shop", "/product/p001"
  query: URLSearchParams;
}

function parseHash(): Route {
  const h = window.location.hash.replace(/^#/, "") || "/";
  const [path, qs = ""] = h.split("?");
  return { path: path || "/", query: new URLSearchParams(qs) };
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(() => parseHash());

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith("#") ? to.slice(1) : to;
    if (window.location.hash === target || window.location.hash === `#${target}`) {
      // same route — still scroll up
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    } else {
      window.location.hash = target.startsWith("/") ? target : `/${target}`;
    }
  }, []);

  return { route, navigate };
}

export function buildQuery(params: Record<string, string | string[] | undefined>): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v == null) continue;
    if (Array.isArray(v)) {
      for (const item of v) sp.append(k, item);
    } else {
      sp.set(k, v);
    }
  }
  const s = sp.toString();
  return s ? `?${s}` : "";
}
