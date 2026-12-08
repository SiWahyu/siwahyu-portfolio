import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { easeOut, viewport } from "@/lib/motion";

const manifestRows = ["name", "base", "education", "focus"];

const AboutText = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-xl">
      <motion.p
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.75, ease: easeOut }}
        className="text-pretty font-space text-[clamp(1.45rem,2.5vw,2.15rem)] font-medium leading-[1.3] text-star-ink"
      >
        {t("about.desc")}
      </motion.p>

      <motion.dl
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.08, delayChildren: 0.15 },
          },
        }}
        className="mt-10 border-t divide-y divide-white/10 border-white/10"
      >
        {manifestRows.map((row) => (
          <motion.div
            key={row}
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: easeOut },
              },
            }}
            className="grid items-baseline gap-3 py-4 grid-cols-[5.5rem_1fr] sm:grid-cols-[7.5rem_1fr] sm:gap-4"
          >
            <dt className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-cyan-300/80">
              {t(`about.manifest.${row}`)}
            </dt>
            <dd className="text-sm leading-relaxed text-pretty text-star-muted sm:text-[0.95rem]">
              {t(`about.${row}Value`)}
            </dd>
          </motion.div>
        ))}
      </motion.dl>
    </div>
  );
};

export default AboutText;
