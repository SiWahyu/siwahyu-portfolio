import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

const LANGS = [
  { code: "ID", label: "Bahasa Indonesia" },
  { code: "EN", label: "English" },
];

const LanguageToggle = () => {
  const { i18n } = useTranslation();
  const lang = (i18n.language || "id").toLowerCase();

  const setLang = (code) => i18n.changeLanguage(code.toLowerCase());

  return (
    <div className="relative flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 backdrop-blur-sm">
      {LANGS.map(({ code, label }) => {
        const active = lang === code.toLowerCase();
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            aria-label={label}
            className={`relative rounded-full px-2.5 py-1.5 font-mono text-[0.7rem] font-semibold tracking-[0.06em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
              active ? "text-space-void" : "text-star-muted hover:text-star-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId="language-pill"
                className="absolute inset-0 rounded-full bg-gradient-to-b from-cyan-200 to-aurora shadow-[0_0_16px_-4px_rgba(34,211,238,0.8)]"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{code}</span>
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
