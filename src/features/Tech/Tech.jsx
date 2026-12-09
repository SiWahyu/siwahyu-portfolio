import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { easeOut, viewport } from "@/lib/motion";
import TechNetwork from "./components/TechNetwork";
import "./tech.css";

const headerReveal = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

export default function Tech({ techRef }) {
  const { t } = useTranslation();

  return (
    <section
      ref={techRef}
      id="tech"
      aria-labelledby="tech-title"
      className="relative w-full px-6 py-24 scroll-mt-24 sm:px-8 md:py-28 lg:px-16"
    >
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute h-72 w-72 rounded-full blur-2xl left-[8%] top-24 bg-[radial-gradient(circle,rgba(34,211,238,0.1),transparent_65%)]" />
        <div className="absolute w-80 h-80 rounded-full blur-2xl right-[4%] bottom-10 bg-[radial-gradient(circle,rgba(255,208,161,0.06),transparent_65%)]" />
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
              {t("tech.label")}
            </p>
            <h2
              id="tech-title"
              className="name-glow text-cosmic mt-3 font-space text-[clamp(3rem,9vw,6.25rem)] font-bold leading-[0.92] tracking-[-0.03em]"
            >
              {t("tech.title")}
            </h2>
          </div>
          <p className="max-w-xs mt-4 text-sm leading-relaxed md:text-right text-star-muted md:mt-0">
            {t("tech.intro")}
          </p>
        </motion.header>

        <motion.div
          className="mt-10 md:mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
        >
          <TechNetwork />
        </motion.div>
      </div>
    </section>
  );
}
