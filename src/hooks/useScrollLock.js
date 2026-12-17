import { useEffect } from "react";
import { useLenis } from "lenis/react";

export function useScrollLock(locked) {
  const lenis = useLenis();

  useEffect(() => {
    if (!locked) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [locked, lenis]);
}
