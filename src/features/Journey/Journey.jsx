import { useEffect, useLayoutEffect, useRef } from "react";
import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Database,
  Flag,
  Globe,
  GraduationCap,
  Layers,
  Lightbulb,
  Palette,
  Play,
  Rocket,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import "./journey.css";

const iconMap = {
  sparkles: Sparkles,
  play: Play,
  code2: Code2,
  layers: Layers,
  rocket: Rocket,
  graduationcap: GraduationCap,
  bookopen: BookOpen,
  briefcase: Briefcase,
  award: Award,
  target: Target,
  users: Users,
  globe: Globe,
  database: Database,
  zap: Zap,
  lightbulb: Lightbulb,
  flag: Flag,
  palette: Palette,
};

export default function Journey({ journeyRef }) {
  const { t, i18n } = useTranslation();
  const journey = t("journey.items", { returnObjects: true });
  const total = journey.length;
  const itemRefs = useRef([]);

  useEffect(() => {
    const entries = itemRefs.current.filter(Boolean);

    if (!entries.length) return;

    if (typeof IntersectionObserver === "undefined") {
      entries.forEach((entry) => {
        entry.dataset.reveal = "shown";
      });
      return;
    }

    const observer = new IntersectionObserver(
      (records) => {
        records.forEach((record) => {
          if (!record.isIntersecting) return;

          record.target.dataset.reveal = "shown";
          observer.unobserve(record.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );

    entries.forEach((entry) => observer.observe(entry));

    return () => observer.disconnect();
  }, [total, i18n.language]);

  useLayoutEffect(() => {
    const entries = itemRefs.current.filter(Boolean);

    if (!entries.length) return;

    let activeIndex = null;
    let frame = 0;

    const applyState = (nextActive) => {
      entries.forEach((entry, index) => {
        let lineState = "upcoming";

        if (index < nextActive - 1) {
          lineState = "reached";
        } else if (index === nextActive - 1) {
          lineState = "active";
        }

        entry.dataset.line = lineState;

        if (index === nextActive) {
          entry.dataset.active = "true";
        } else {
          delete entry.dataset.active;
        }
      });
    };

    const measure = () => {
      frame = 0;

      const trigger = window.innerHeight * 0.55;
      let nextActive = -1;

      entries.forEach((entry, index) => {
        const node = entry.querySelector(".journey__node-ring");

        if (!node) return;

        const rect = node.getBoundingClientRect();

        if (rect.top + rect.height * 0.5 <= trigger) {
          nextActive = index;
        }
      });

      if (nextActive === activeIndex) return;

      activeIndex = nextActive;
      applyState(nextActive);
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    measure();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [total, i18n.language]);

  return (
    <section
      ref={journeyRef}
      id="journey"
      aria-labelledby="journey-title"
      className="journey relative w-full px-6 py-24 scroll-mt-24 sm:px-8 md:py-28 lg:px-16"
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
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              {t("journey.label")}
            </p>
            <h2
              id="journey-title"
              className="name-glow text-cosmic mt-3 font-space text-[clamp(3rem,9vw,6.25rem)] font-bold leading-[0.92] tracking-[-0.03em]"
            >
              {t("journey.title")}
            </h2>
          </div>
          <p className="max-w-xs mt-4 text-sm leading-relaxed md:text-right text-star-muted md:mt-0">
            {t("journey.desc")}
          </p>
        </header>

        <ol className="journey__trail">
          {journey.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            const side = index % 2 === 0 ? "left" : "right";
            const isCurrent = index === total - 1;

            return (
              <li
                key={item.year}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                className="journey__entry"
                data-side={side}
                data-current={isCurrent ? "true" : undefined}
                data-reveal="pending"
              >
                <article className="journey__content">
                  <div className="journey__top">
                    <div className="journey__year">
                      <span className="journey__year-num">{item.year}</span>
                    </div>

                    <div className="journey__meta">
                      <span className="journey__phase">{item.phase}</span>
                      <span className="journey__org">{item.organization}</span>
                    </div>
                  </div>

                  <h3 className="journey__title">{item.title}</h3>

                  <ul className="journey__points">
                    {item.points.map((point) => (
                      <li key={point}>
                        <span
                          className="journey__bullet"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="journey__tech">
                    {item.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </article>

                <span className="journey__node" aria-hidden="true">
                  <span className="journey__node-ring">
                    <Icon size={isCurrent ? 19 : 16} strokeWidth={1.7} />
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
