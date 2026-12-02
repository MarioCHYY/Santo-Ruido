import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Plain <a href="/..."> and <a href="#..."> links work as in-app navigation, so the sections can keep
 * using ordinary anchors. A hash scrolls to its section once the page is there; a new page starts at the top.
 */
export function Routing() {
  const navigate = useNavigate();
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href) return;
      if (href.startsWith("#")) {
        if (href === "#" || document.getElementById(href.slice(1))) return; // it's on this page: the browser scrolls
        e.preventDefault();
        navigate("/" + href);
      } else if (href.startsWith("/")) {
        e.preventDefault();
        navigate(href);
      }
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [navigate]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      return;
    }
    let tries = 0;
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else if (tries++ < 20) window.setTimeout(go, 50);
    };
    go();
  }, [pathname, hash, key]);

  return null;
}
