import { useTranslation } from "react-i18next";
import "./footer.css";

const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const linkClass =
    "inline-block border-b border-transparent pb-0.5 text-[0.78rem] font-medium text-star-muted transition-colors duration-200 hover:border-aurora/40 hover:text-aurora focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300";

  const socials = [
    {
      label: t("footer.social.github"),
      href: t("contact.socialLinks.github"),
      external: true,
    },
    {
      label: t("footer.social.linkedin"),
      href: t("contact.socialLinks.linkedin"),
      external: true,
    },
    {
      label: t("footer.social.email"),
      href: `mailto:${t("contact.email")}`,
      external: false,
    },
  ];

  return (
    <footer className="border-t border-white/10 px-6 sm:px-8 lg:px-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-space text-[0.95rem] font-semibold tracking-[-0.01em] text-star-ink">
            {t("footer.name")}
          </p>
          <p className="mt-1.5 text-[0.7rem] tracking-[0.02em] text-star-muted">
            &copy; {year}
          </p>
        </div>

        <nav
          aria-label={t("footer.socialLabel")}
          className="footer__socials"
        >
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noreferrer" : undefined}
                  className={linkClass}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
