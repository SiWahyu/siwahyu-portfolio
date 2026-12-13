import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Github } from "lucide-react";
import { easeOut, viewport } from "@/lib/motion";
import MissionMedia from "./components/MissionMedia";
import "./project.css";

const headerReveal = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

const projectImages = import.meta.glob(
  "../../assets/projects/**/*.{jpg,jpeg,png,webp,avif,gif}",
  { eager: true, import: "default" },
);

const resolveImages = (names = []) =>
  names
    .map((name) => projectImages[`../../assets/projects/${name}`])
    .filter(Boolean);

function ProjectActions({ project }) {
  const { t } = useTranslation();
  const demo = project.demo ?? project.live ?? null;

  return (
    <div className="project__actions">
      <a
        className="project__action"
        href={project.link}
        target="_blank"
        rel="noreferrer"
      >
        <Github size={15} aria-hidden="true" />
        <span>{t("project.badge.sourceCode")}</span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </a>

      {demo ? (
        <a
          className="project__action"
          href={demo}
          target="_blank"
          rel="noreferrer"
        >
          <span>{t("project.ui.liveDemo")}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}

export default function Project({ projectRef }) {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const projects = t("project.items", { returnObjects: true })
    .map((project) => ({ ...project, images: resolveImages(project.images) }))
    .reverse();

  const selected = projects[selectedIndex] ?? projects[0];

  if (!selected) return null;

  const statusLabel =
    selected.status === "completed"
      ? t("project.badge.completed")
      : t("project.badge.inProgress");

  return (
    <section
      ref={projectRef}
      id="project"
      aria-labelledby="project-title"
      className="project relative w-full px-6 py-24 scroll-mt-24 sm:px-8 md:py-28 lg:px-16"
    >
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute h-72 w-72 rounded-full blur-2xl left-[6%] top-24 bg-[radial-gradient(circle,rgba(34,211,238,0.1),transparent_65%)]" />
        <div className="absolute w-80 h-80 rounded-full blur-2xl right-[3%] bottom-16 bg-[radial-gradient(circle,rgba(255,208,161,0.06),transparent_65%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.header
          variants={headerReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="border-b pb-7 border-white/10 md:flex md:items-end md:justify-between md:gap-10"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              {t("project.label")}
            </p>
            <h2
              id="project-title"
              className="name-glow text-cosmic mt-3 font-space text-[clamp(3rem,9vw,6.25rem)] font-bold leading-[0.92] tracking-[-0.03em]"
            >
              {t("project.title")}
            </h2>
          </div>
          <p className="max-w-xs mt-4 text-sm leading-relaxed md:text-right text-star-muted md:mt-0">
            {t("project.desc")}
          </p>
        </motion.header>

        <div className="project__explorer">
          <div className="project__stage">
            <MissionMedia
              key={selectedIndex}
              images={selected.images}
              name={selected.name}
              variant="featured"
            />
          </div>

          <div className="project__panel">
            <div
              className="project__details"
              aria-live="polite"
              aria-atomic="true"
            >
              <motion.div
                key={selectedIndex}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: easeOut }}
              >
                <div className="project__meta">
                  <span className="project__category">{selected.category}</span>
                  <span
                    className="project__status"
                    data-status={selected.status}
                  >
                    {statusLabel}
                  </span>
                </div>

                <h3 className="project__title">{selected.name}</h3>
                <p className="project__desc">{selected.deskrip}</p>

                <div className="project__stack">
                  <p className="project__stack-label">
                    {t("project.ui.stack")}
                  </p>
                  <p className="project__stack-list">
                    {selected.tech.join(", ")}
                  </p>
                </div>

                <ProjectActions project={selected} />
              </motion.div>
            </div>

            <div className="project__index">
              <p className="project__index-label">
                {t("project.ui.allProjects")}
              </p>
              <ul className="project__index-list">
                {projects.map((project, index) => {
                  const active = index === selectedIndex;

                  return (
                    <li key={index} className="project__index-item">
                      <button
                        type="button"
                        className="project__index-button"
                        data-active={active}
                        aria-pressed={active}
                        onClick={() => setSelectedIndex(index)}
                      >
                        <span className="project__index-thumb">
                          <img
                            src={project.images[0]}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            draggable="false"
                          />
                        </span>
                        <span className="project__index-copy">
                          <span className="project__index-name">
                            {project.name}
                          </span>
                          <span className="project__index-cat">
                            {project.category}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
