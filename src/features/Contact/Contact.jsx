import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { revealUp } from "@/lib/motion";
import CardSocialMedia from "./components/CardSocialMedia";
import EmailCopy from "./components/EmailCopy";
import "./contact.css";

export default function Contact({ contactRef }) {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  const socialMedia = [
    {
      name: t("contact.social.github"),
      link: t("contact.socialLinks.github"),
    },
    {
      name: t("contact.social.linkedin"),
      link: t("contact.socialLinks.linkedin"),
    },
    {
      name: t("contact.social.instagram"),
      link: t("contact.socialLinks.instagram"),
    },
  ];

  const headline = t("contact.headline", { returnObjects: true });
  const headlineLines = Array.isArray(headline) ? headline : [headline];
  const headlineLabel = headlineLines.join(" ");

  return (
    <section
      ref={contactRef}
      id="contact"
      aria-labelledby="contact-title"
      className="contact relative w-full px-6 py-24 scroll-mt-24 sm:px-8 md:py-28 lg:px-16"
    >
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute h-72 w-72 rounded-full blur-2xl left-[4%] top-24 bg-[radial-gradient(circle,rgba(34,211,238,0.1),transparent_65%)]" />
        <div className="absolute w-80 h-80 rounded-full blur-2xl right-[2%] bottom-10 bg-[radial-gradient(circle,rgba(255,208,161,0.07),transparent_65%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <header className="border-b pb-7 border-white/10 md:flex md:items-end md:justify-between md:gap-10">
          <div>
            <motion.p
              {...revealUp(reduce, 0, 14)}
              className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300"
            >
              {t("contact.label")}
            </motion.p>
            <h2
              id="contact-title"
              className="name-glow text-cosmic mt-3 font-space text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.03em]"
              aria-label={headlineLabel}
            >
              {headlineLines.map((line, index) => (
                <motion.span
                  key={`${line}-${index}`}
                  {...revealUp(reduce, 0.08 + index * 0.08, 14)}
                  className="contact__headline-line"
                  aria-hidden="true"
                >
                  {line}
                  {index < headlineLines.length - 1 ? " " : null}
                </motion.span>
              ))}
            </h2>
          </div>

          <motion.p
            {...revealUp(reduce, 0.2, 16)}
            className="max-w-xs mt-4 text-sm leading-relaxed md:text-right text-star-muted md:mt-0"
          >
            {t("contact.desc")}
          </motion.p>
        </header>

        <div className="contact__body">
          <EmailCopy email={t("contact.email")} />

          <nav className="contact__socials" aria-label={t("contact.socialLabel")}>
            <ul className="contact__social-list">
              {socialMedia.map((media, index) => (
                <li key={media.name}>
                  <CardSocialMedia
                    media={media}
                    delay={0.12 + index * 0.06}
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
