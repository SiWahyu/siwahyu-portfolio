import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageToggle from "./LanguageToggle";
import { easeOut } from "@/lib/motion";

const MENU_ITEMS = ["Home", "About", "Tech", "Project", "Journey", "Contact"];
const DESKTOP_QUERY = "(min-width: 768px)";

const NavLink = ({ label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-current={active ? "page" : undefined}
    className={`group relative inline-flex items-center py-2 font-space text-[0.875rem] font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 ${
      active ? "text-star-ink" : "text-star-muted hover:text-star-ink"
    }`}
  >
    {label}
    <span
      aria-hidden="true"
      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gradient-to-r from-aurora via-aurora/60 to-transparent transition-transform duration-200 ease-out motion-reduce:transition-none ${
        active
          ? "scale-x-100 shadow-[0_1px_8px_rgba(103,232,249,0.45)]"
          : "scale-x-0 group-hover:scale-x-100"
      }`}
    />
  </button>
);

export default function Navbar({
  aboutRef,
  techRef,
  heroRef,
  projectRef,
  journeyRef,
  contactRef,
  activeSection,
  setActiveSection,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();

  const sections = {
    Home: heroRef,
    About: aboutRef,
    Tech: techRef,
    Project: projectRef,
    Journey: journeyRef,
    Contact: contactRef,
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event) => {
      if (event.matches) setIsOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleNavigate = (name) => {
    const ref = sections[name];
    const wasOpen = isOpen;

    setIsOpen(false);
    setActiveSection(name);

    if (!ref?.current) return;

    if (wasOpen) {
      window.setTimeout(() => {
        ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 180);
    } else {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const solid = scrolled || isOpen;

  return (
    <nav className="fixed inset-x-0 top-0 z-50" aria-label={t("nav.primary")}>
      <div
        className={`relative z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
          solid
            ? "border-b border-white/10 bg-space-void/85 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="px-6 sm:px-8 lg:px-16">
          <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto] items-center gap-4 md:h-[4.5rem] md:grid-cols-[1fr_auto_1fr]">
            <button
              type="button"
              onClick={() => handleNavigate("Home")}
              className="group flex w-fit items-center gap-2.5 rounded-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              <span className="font-space text-[1.05rem] font-semibold tracking-[-0.01em] text-star-ink transition-colors duration-200 group-hover:text-white">
                {t("nav.title")}
              </span>
            </button>

            <ul className="items-center justify-center hidden gap-6 md:flex lg:gap-8">
              {MENU_ITEMS.map((item) => (
                <li key={item}>
                  <NavLink
                    label={t(`nav.menu.${item.toLowerCase()}`)}
                    active={activeSection === item}
                    onClick={() => handleNavigate(item)}
                  />
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 justify-self-end">
              <LanguageToggle />
              <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                aria-controls={isOpen ? "mobile-navigation" : undefined}
                aria-label={t(isOpen ? "nav.closeMenu" : "nav.openMenu")}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-star-ink transition-colors duration-200 hover:border-cyan-300/40 hover:bg-white/[0.08] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 md:hidden"
              >
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={isOpen ? "close" : "menu"}
                    initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.85 }}
                    transition={{ duration: 0.16, ease: easeOut }}
                    className="grid place-items-center"
                  >
                    {isOpen ? (
                      <X className="size-4.5" />
                    ) : (
                      <Menu className="size-4.5" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              aria-hidden="true"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: easeOut }}
              className="fixed inset-0 z-40 bg-space-void/55 md:hidden"
            />
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: easeOut }}
              className="absolute inset-x-0 z-50 px-6 pt-2 top-full md:hidden"
            >
              <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-space-deep/95 p-2 shadow-[0_30px_70px_-24px_rgba(2,8,23,0.95)] backdrop-blur-xl">
                <ul className="flex flex-col">
                  {MENU_ITEMS.map((item) => {
                    const active = activeSection === item;
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => handleNavigate(item)}
                          aria-current={active ? "page" : undefined}
                          className={`group flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left font-space text-base font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
                            active
                              ? "bg-white/[0.06] text-star-ink"
                              : "text-star-muted hover:bg-white/[0.04] hover:text-star-ink"
                          }`}
                        >
                          <span>{t(`nav.menu.${item.toLowerCase()}`)}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
