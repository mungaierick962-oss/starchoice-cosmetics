import { createContext, useCallback, useContext, type ReactNode } from "react";
import { useRouter, type Route } from "@/lib/router";

// Provides navigate() and the current route to the whole tree.
interface NavState {
  route: Route;
  navigate: (to: string) => void;
}

const NavContext = createContext<NavState | null>(null);

export function NavProvider({ children }: { children: ReactNode }) {
  const { route, navigate } = useRouter();
  return <NavContext.Provider value={{ route, navigate }}>{children}</NavContext.Provider>;
}

export function useNav(): NavState {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be used within NavProvider");
  return ctx;
}
