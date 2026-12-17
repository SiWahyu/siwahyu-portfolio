import { useState } from "react";
import { Rocket } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useScrollTo } from "@/hooks/useScrollTo";

const ButtonStart = ({ aboutRef }) => {
  const [launched, setLaunched] = useState(false);
  const { t } = useTranslation();
  const scrollTo = useScrollTo();

  const handleStartButton = () => {
    setLaunched(true);
    scrollTo(aboutRef);
    window.setTimeout(() => setLaunched(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={handleStartButton}
      className="cta-shine group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-cyan-300 via-cyan-200 to-teal-200 pl-2 pr-6 text-[#03121a] shadow-[0_14px_38px_-10px_rgba(34,211,238,0.65)] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 justify-center "
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#03121a] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
        <Rocket
          strokeWidth={2.4}
          className={`size-4 text-cyan-200 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            launched
              ? "rotate-45 translate-x-0.5"
              : "-rotate-45 group-hover:rotate-45 group-hover:translate-x-0.5"
          }`}
        />
      </span>
      <span className="text-sm font-semibold tracking-wide font-space">
        {t("hero.cta")}
      </span>
    </button>
  );
};

export default ButtonStart;
