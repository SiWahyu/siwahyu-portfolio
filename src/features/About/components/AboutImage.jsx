import astronautIllustration from "@/assets/astronaut.svg";
import { motion } from "motion/react";
import { easeOut, viewport } from "@/lib/motion";

const AboutImage = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={viewport}
    transition={{ duration: 1, ease: easeOut, delay: 0.1 }}
    className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem] lg:max-w-[23rem]"
  >
    <div className="pointer-events-none absolute inset-[-18%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.26),rgba(34,211,238,0)_62%)] blur-[8px]" />

    <div
      className="pointer-events-none absolute inset-[-10%] orbit-spin-rev"
      aria-hidden="true"
    >
      <div className="absolute inset-0 border rounded-full border-white/10" />
      <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 shadow-[0_0_10px_2px_rgba(255,255,255,0.5)]" />
    </div>

    <div
      className="pointer-events-none absolute inset-[3%] orbit-spin"
      aria-hidden="true"
    >
      <div className="absolute inset-0 border rounded-full border-cyan-300/15" />
      <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aurora shadow-[0_0_14px_3px_rgba(103,232,249,0.7)]" />
    </div>

    <div className="relative overflow-hidden border rounded-full aspect-square border-white/12 bg-[radial-gradient(circle_at_50%_32%,#0f1d38_0%,#0a1326_48%,#05070f_100%)] shadow-[0_40px_90px_-24px_rgba(2,8,23,0.95),inset_0_1px_0_rgba(255,255,255,0.12)]">
      <div className="absolute inset-0 bg-[radial-gradient(1px_1px_at_22%_28%,rgba(255,255,255,0.8),transparent),radial-gradient(1.5px_1.5px_at_72%_18%,rgba(201,247,255,0.7),transparent),radial-gradient(1px_1px_at_82%_64%,rgba(255,230,200,0.6),transparent),radial-gradient(1.5px_1.5px_at_34%_76%,rgba(255,255,255,0.6),transparent)]" />
      <img
        src={astronautIllustration}
        alt="Illustration of an astronaut drifting in orbit"
        className="absolute inset-0 object-contain w-full h-full p-6 select-none sm:p-8"
        draggable="false"
      />
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_70%_16%,rgba(103,232,249,0.14),transparent_52%)]" />
      <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/12 shadow-[inset_0_2px_24px_rgba(2,8,23,0.6)]" />
    </div>

    <motion.img
      src="/images/amongus/amongus_cyan.png"
      alt=""
      draggable="false"
      className="pointer-events-none absolute w-12 bottom-6 -left-4 select-none drop-shadow-[0_12px_22px_rgba(0,0,0,0.5)] sm:w-14"
      animate={{ y: [0, -10, 0], rotate: [-6, 4, -6] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
  </motion.div>
);

export default AboutImage;
