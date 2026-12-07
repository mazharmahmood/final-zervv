import { createContext, useContext, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";

export type Route = { path: string; segments: string[]; query: URLSearchParams };

export function parseHash(hash: string = window.location.hash): Route {
  const raw = hash.replace(/^#/, "") || "/";
  const [p, q = ""] = raw.split("?");
  const segments = p.split("/").filter(Boolean);
  return { path: "/" + segments.join("/"), segments, query: new URLSearchParams(q) };
}

type NavCtx = { route: Route; navigate: (to: string) => void };

export const NavContext = createContext<NavCtx>({
  route: parseHash("#/"),
  navigate: () => {},
});

export const useNav = () => useContext(NavContext);

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  children: ReactNode;
};

export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const { navigate } = useNav();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={"#" + to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}