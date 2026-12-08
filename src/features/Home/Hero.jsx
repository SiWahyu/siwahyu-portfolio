import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import HeroTitle from "./components/HeroTitle";
import ButtonStart from "./components/ButtonStart";
import ButtonProjects from "./components/ButtonProjects";
import HeroImage from "./components/HeroImage";
import { easeOut, viewport } from "@/lib/motion";

const enter = (delay) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { ...viewport, amount: 0.15, once: true },
  transition: { duration: 0.8, delay, ease: easeOut },
});

export default function Hero({ aboutRef, heroRef, projectRef }) {
  const { t } = useTranslation();

  return (
    <section
      ref={heroRef}
      className="relative flex items-center justify-center w-full px-6 pb-12 overflow-hidden pt-28 min-h-svh sm:px-8 lg:px-16 lg:pb-16"
    >
      <div className="mx-auto flex flex-col-reverse lg:flex-none lg:grid w-full max-w-6xl items-center gap-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="order-1 text-center lg:text-left">
          <motion.div {...enter(0.05)}>
            <HeroTitle />
          </motion.div>

          <motion.p
            {...enter(0.15)}
            className="max-w-md mx-auto mt-6 text-base leading-relaxed font-body text-star-muted/90 sm:text-lg lg:mx-0"
          >
            {t("hero.tagline")}
          </motion.p>

          <motion.div
            {...enter(0.25)}
            className="flex flex-col items-stretch justify-center gap-3 mt-8 sm:flex-row sm:items-center lg:justify-start"
          >
            <ButtonStart aboutRef={aboutRef} />
            <ButtonProjects projectRef={projectRef} />
          </motion.div>
        </div>

        <motion.div
          className="order-2"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ ...viewport, amount: 0.2, once: true }}
          transition={{ duration: 1, delay: 0.1, ease: easeOut }}
        >
          <HeroImage />
        </motion.div>
      </div>

      <div className="absolute inset-x-0 justify-center hidden pointer-events-none bottom-5 lg:flex">
        <div className="flex flex-col items-center gap-2 text-xs font-medium tracking-[0.2em] text-star-muted/70">
          <span>{t("hero.scroll")}</span>
          <span className="relative block w-px h-8 overflow-hidden bg-white/15">
            <span className="absolute inset-x-0 top-0 block w-px h-3 mx-auto scroll-cue__dot bg-aurora" />
          </span>
        </div>
      </div>
    </section>
  );
}
