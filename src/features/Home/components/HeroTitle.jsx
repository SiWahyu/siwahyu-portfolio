import TextType from "@/components/TextType";
import { useTranslation } from "react-i18next";

const HeroTitle = () => {
  const { t } = useTranslation();

  return (
    <div className="font-space">
      <p className="flex items-center justify-center gap-2 text-sm font-medium tracking-[0.16em] text-star-muted lg:justify-start">
        <span>{t("hero.greeting")}</span>
        <img
          src="/images/hello.gif"
          alt=""
          width={32}
          height={32}
          className="w-8 -translate-y-0.5 select-none"
        />
      </p>

      <h1 className="name-glow text-cosmic text-[clamp(2.6rem,7.5vw,6.25rem)] font-bold leading-[1.25] tracking-[-0.03em]">
        {t("nav.title")}
      </h1>

      <div className="flex flex-wrap items-baseline justify-center mt-4 text-lg gap-x-2 gap-y-1 font-body text-star-muted sm:text-xl lg:justify-start">
        <span className="text-star-muted/90">{t("hero.iam")}</span>
        <span className="text-xl font-semibold font-space text-aurora sm:text-2xl">
          <TextType
            text={t("hero.roles", { returnObjects: true })}
            typingSpeed={85}
            pauseDuration={1500}
            showCursor
            cursorCharacter="▎"
            deletingSpeed={45}
            cursorBlinkDuration={0.5}
          />
        </span>
      </div>
    </div>
  );
};

export default HeroTitle;
