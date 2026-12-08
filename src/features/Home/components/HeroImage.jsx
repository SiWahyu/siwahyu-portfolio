import siwahyuImage from "../../../assets/siwahyu.webp";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

const HeroImage = () => {
  const { t } = useTranslation();

  return (
    <div className="relative mx-auto aspect-square w-[min(68vw,20rem)] sm:w-[min(64vw,22rem)] lg:w-[26rem]">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-[-18%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.30),rgba(34,211,238,0)_62%)] blur-[6px]" />

      {/* outer orbit */}
      <div className="pointer-events-none absolute inset-[-12%] orbit-spin-rev">
        <div className="absolute inset-0 border rounded-full border-white/10" />
        <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 shadow-[0_0_10px_2px_rgba(255,255,255,0.5)]" />
      </div>

      {/* inner orbit */}
      <div className="pointer-events-none absolute inset-[2%] orbit-spin">
        <div className="absolute inset-0 border rounded-full border-cyan-300/15" />
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aurora shadow-[0_0_14px_3px_rgba(103,232,249,0.7)]" />
      </div>

      {/* portrait */}
      <motion.div
        className="absolute inset-[7%] overflow-hidden rounded-full border border-white/12 bg-space-panel shadow-[0_30px_80px_-20px_rgba(2,8,23,0.9),inset_0_1px_0_rgba(255,255,255,0.12)]"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.03 }}
      >
        <img
          src={siwahyuImage}
          alt="Portrait of SiWahyu"
          className="object-cover w-full h-full"
          draggable="false"
        />
        <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_72%_18%,rgba(103,232,249,0.16),transparent_52%)]" />
        <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_118%,rgba(4,10,20,0.6),transparent_58%)]" />
        <div className="absolute inset-0 rounded-full pointer-events-none ring-1 ring-inset ring-white/15" />
        <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_2px_18px_rgba(2,8,23,0.55)]" />
      </motion.div>

      {/* companion crewmate */}
      <motion.img
        src="/images/amongus/amongus_cyan.png"
        alt=""
        draggable="false"
        className="pointer-events-none absolute -left-3 bottom-8 w-14 select-none drop-shadow-[0_12px_22px_rgba(0,0,0,0.5)] sm:w-16"
        animate={{ y: [0, -10, 0], rotate: [-6, 4, -6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default HeroImage;
