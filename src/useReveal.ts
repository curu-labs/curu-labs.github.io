import { useEffect } from "react";

/**
 * Reveal once: every [data-reveal] element gets a `data-in` attribute when it enters the viewport.
 * An attribute rather than a class, so React re-rendering an element's className never hides it again.
 * Hidden states only apply under html.js and prefers-reduced-motion: no-preference (see index.css).
 * Elements React adds later (the hub list after the live catalog arrives) are picked up by a MutationObserver.
 */
export function useReveal() {
  useEffect(() => {
    const show = (el: Element) => el.setAttribute("data-in", "");
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          show(e.target);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
    const watch = (root: ParentNode) =>
      root.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    watch(document);

    const mo = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches("[data-reveal]:not([data-in])")) io.observe(n);
          watch(n);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // safety net: anything on screen still hidden after load is shown
    const t = window.setTimeout(() => {
      document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) show(el);
      });
    }, 2500);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearTimeout(t);
    };
  }, []);
}
