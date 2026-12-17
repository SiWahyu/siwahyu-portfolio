import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useScrollTo } from "@/hooks/useScrollTo";

const ButtonProjects = ({ projectRef }) => {
  const { t } = useTranslation();
  const scrollTo = useScrollTo();

  const handleClick = () => {
    scrollTo(projectRef);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 font-space text-sm font-semibold text-star-ink transition duration-200 ease-out hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-white/[0.08] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
    >
      {t("hero.ctaProjects")}
      <ArrowUpRight
        strokeWidth={2.4}
        className="size-4 text-aurora transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </button>
  );
};

export default ButtonProjects;
