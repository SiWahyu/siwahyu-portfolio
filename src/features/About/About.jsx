import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import AboutText from "./components/AboutText";
import AboutImage from "./components/AboutImage";
import AboutTrajectory from "./components/AboutTrajectory";
import { easeOut, viewport } from "@/lib/motion";

const headerReveal = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

export default function About({ aboutRef }) {
  const { t } = useTranslation();

  return (
    <section
      ref={aboutRef}
      id="about"
      aria-labelledby="about-title"
      className="relative w-full px-6 py-24 scroll-mt-24 sm:px-8 md:py-28 lg:px-16"
    >
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute h-72 w-72 rounded-full blur-2xl left-[4%] top-20 bg-[radial-gradient(circle,rgba(34,211,238,0.12),transparent_65%)]" />
        <div className="absolute w-80 h-80 rounded-full blur-2xl right-[2%] bottom-0 bg-[radial-gradient(circle,rgba(255,208,161,0.08),transparent_65%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.header
          variants={headerReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="border-b pb-7 border-white/10 md:flex md:items-end md:justify-between md:gap-10"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              {t("about.label")}
            </p>
            <h2
              id="about-title"
              className="name-glow text-cosmic mt-3 font-space text-[clamp(3rem,9vw,6.25rem)] font-bold leading-[0.92] tracking-[-0.03em]"
            >
              {t("about.title")}
            </h2>
          </div>
        </motion.header>

        <div className="grid items-start gap-14 mt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 xl:gap-20">
          <AboutText />
          <AboutImage />
        </div>

        <AboutTrajectory />
      </div>
    </section>
  );
}
