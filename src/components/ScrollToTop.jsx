import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const ScrollToTop = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      setIsVisible(scrollTop > 400);
      setProgress(maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      aria-label={t("footer.backToTop")}
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      onClick={scrollToTop}
      className={`group fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-full bg-space-void/80 text-star-muted shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md transition-[opacity,transform,color,background-color] duration-200 ease-out hover:bg-space-deep/90 hover:text-aurora focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 motion-reduce:transition-none md:bottom-6 md:right-6 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 44 44"
        className="pointer-events-none absolute inset-0 -rotate-90"
        fill="none"
      >
        <circle
          cx="22"
          cy="22"
          r={RADIUS}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.5"
        />
        <circle
          cx="22"
          cy="22"
          r={RADIUS}
          stroke="rgba(103,232,249,0.85)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>

      <ArrowUp
        aria-hidden="true"
        strokeWidth={2}
        className="relative size-4 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      />
    </button>
  );
};

export default ScrollToTop;
