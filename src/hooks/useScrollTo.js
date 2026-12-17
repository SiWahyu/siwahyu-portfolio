import { useCallback } from "react";
import { useLenis } from "lenis/react";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useScrollTo() {
  const lenis = useLenis();

  return useCallback(
    (target, options = {}) => {
      const resolved = target?.current ?? target;
      if (resolved == null) return;

      if (lenis) {
        lenis.scrollTo(resolved, options);
        return;
      }

      const reduce = prefersReducedMotion();

      if (typeof resolved === "number") {
        window.scrollTo({
          top: resolved,
          behavior: reduce ? "auto" : "smooth",
        });
        return;
      }

      resolved.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    },
    [lenis],
  );
}
