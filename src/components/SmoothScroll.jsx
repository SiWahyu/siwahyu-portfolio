import { useMemo } from "react";
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import "lenis/dist/lenis.css";

const SmoothScroll = ({ children }) => {
  const reduceMotion = useReducedMotion();

  const options = useMemo(
    () => ({
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      syncTouch: false,
      smoothWheel: !reduceMotion,
      respectReducedMotion: true,
    }),
    [reduceMotion],
  );

  return (
    <ReactLenis root options={options}>
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
