import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { easeOut, viewport } from "@/lib/motion";

export default function AboutTrajectory() {
  const { t } = useTranslation();
  const items = t("about.trajectory.items", { returnObjects: true });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease: easeOut }}
      className="pt-10 mt-16 border-t border-white/10 md:mt-20"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-cyan-300">
          {t("about.trajectory.label")}
        </p>
        <p className="text-sm font-space text-star-muted">
          {t("about.trajectory.title")}
        </p>
      </div>

      <div className="relative mt-8 md:mt-10">
        <span
          aria-hidden="true"
          className="absolute left-0 w-px top-1 bottom-1 bg-gradient-to-b from-cyan-300/45 via-white/12 to-transparent md:hidden"
        />
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewport}
          transition={{ duration: 1.1, ease: easeOut, delay: 0.15 }}
          className="absolute inset-x-0 top-0 hidden h-px origin-left md:block bg-gradient-to-r from-cyan-300/70 via-cyan-300/25 to-ember/50"
        />

        <ol className="relative grid gap-9 md:grid-cols-3 md:gap-8">
          {items.map((item) => (
            <li key={item.year} className="relative pl-6 md:pl-0 md:pt-9">
              <span
                aria-hidden="true"
                className="absolute w-2.5 h-2.5 rounded-full border border-cyan-300/70 bg-space-void shadow-[0_0_12px_rgba(34,211,238,0.55)] -left-[5px] top-[2px] md:left-0 md:top-0 md:-translate-y-1/2"
              />
              <p className="font-space text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-none text-star-ink">
                {item.year}
              </p>
              <h3 className="mt-3 text-base font-semibold font-space text-star-ink">
                {item.title}
              </h3>
              <p className="max-w-xs mt-2 text-sm leading-relaxed text-pretty text-star-muted">
                {item.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </motion.div>
  );
}
