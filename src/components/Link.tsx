import { type AnchorHTMLAttributes, type ReactNode } from "react";
import { useNav } from "@/context/NavContext";

// Hash-based anchor. Renders a real <a> so middle-click/ctrl-click and
// accessibility work, but navigation is handled by the router on click.
interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
}

export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const { navigate } = useNav();
  const href = to.startsWith("#") ? to : `#${to}`;

  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
