import { useEffect, useState } from "react";
import { findCategory } from "../techData";

export function useTechInteraction() {
  const [hovered, setHovered] = useState(null);
  const [focused, setFocused] = useState(null);

  const activeId = hovered ?? focused;
  const activeCategory = activeId ? findCategory(activeId) : null;
  const activeCat = activeCategory?.id ?? null;

  const handlersFor = (tech) => ({
    onEnter: (event) => {
      if (event.pointerType === "mouse") setHovered(tech);
    },
    onLeave: (event) => {
      if (event.pointerType === "mouse") {
        setHovered((current) => (current === tech ? null : current));
      }
    },
    onFocus: (event) => {
      if (event.currentTarget.matches(":focus-visible")) setFocused(tech);
    },
    onBlur: () => {
      setFocused((current) => (current === tech ? null : current));
    },
  });

  return { activeId, activeCat, handlersFor };
}

export function usePageHidden() {
  const [hidden, setHidden] = useState(() => {
    if (typeof document === "undefined") return false;
    return document.hidden;
  });

  useEffect(() => {
    const onChange = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return hidden;
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);

    setMatches(mediaQuery.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}
