import { motion } from "motion/react";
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

const pad = (value) => String(value).padStart(2, "0");

function MissionLinks({ project, compact = false }) {
  const { t } = useTranslation();
  const demo = project.demo ?? project.live ?? null;

  return (
    <div
      className={`mission-actions${compact ? " mission-actions--compact" : ""}`}
    >
      {compact ? (
        <a
          className="mission-link"
          href={project.link}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={15} aria-hidden="true" />
          <span>{t("project.badge.sourceCode")}</span>
          <ArrowUpRight
            className="mission-action__arrow"
            size={13}
            aria-hidden="true"
          />
        </a>
      ) : (
        <a
          className="mission-btn mission-btn--primary"
          href={project.link}
          target="_blank"
          rel="noreferrer"
        >
          <span className="mission-btn__glyph" aria-hidden="true">
            <Github size={20} />
          </span>
          <span className="mission-btn__label">
            {t("project.badge.sourceCode")}
          </span>
        </a>
      )}

      {demo ? (
        <a
          className={compact ? "mission-link" : "mission-btn mission-btn--ghost"}
          href={demo}
          target="_blank"
          rel="noreferrer"
        >
          <span>{t("project.ui.liveDemo")}</span>
          <ArrowUpRight
            className="mission-action__arrow"
            size={compact ? 13 : 15}
            aria-hidden="true"
          />
        </a>
      ) : null}
    </div>
  );
}

function MissionTech({ tech = [], variant = "featured", showLabel = false }) {
  const { t } = useTranslation();

  return (
    <div className={`mission-tech mission-tech--${variant}`}>
      {showLabel ? (
        <span className="mission-tech__label">{t("project.ui.payload")}</span>
      ) : null}
      <ul className="mission-tech__list">
        {tech.map((item) => (
          <li key={item} className="mission-chip">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Project({ projectRef }) {
  const { t } = useTranslation();
  const projects = t("project.items", { returnObjects: true })
    .map((project) => ({ ...project, images: resolveImages(project.images) }))
    .reverse();

  const [featured, ...supporting] = projects;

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

        {featured ? (
          <motion.article
            className="mission-featured"
            aria-label={featured.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.08 }}
          >
            <div className="mission-featured__media">
              <span className="mission-orbit mission-orbit--a" aria-hidden="true" />
              <span className="mission-orbit mission-orbit--b" aria-hidden="true" />
              <div className="mission-viewport mission-viewport--featured">
                <MissionMedia
                  images={featured.images}
                  name={featured.name}
                  variant="featured"
                  autoAdvance
                />
              </div>
              <img
                className="mission-crew"
                src="/images/amongus/amongus_cyan.png"
                alt=""
                width={96}
                height={125}
                draggable="false"
                aria-hidden="true"
              />
            </div>

            <div className="mission-featured__info">
              <div className="mission-featured__eyebrow">
                <span className="mission-featured__code">
                  M—{pad(1)}
                </span>
                <span className="mission-featured__sep" aria-hidden="true" />
                <span className="mission-featured__cat">
                  {featured.category}
                </span>
              </div>

              <h3 className="mission-featured__title">{featured.name}</h3>
              <p className="mission-featured__desc">{featured.deskrip}</p>

              <MissionTech
                tech={featured.tech}
                variant="featured"
                showLabel
              />

              <MissionLinks project={featured} />
            </div>
          </motion.article>
        ) : null}

        {supporting.length ? (
          <div className="mission-archive">
            <div className="mission-archive__head">
              <p className="mission-archive__label">
                {t("project.ui.archive")}
              </p>
              <span className="mission-archive__rule" aria-hidden="true" />
              <span className="mission-archive__count">
                {pad(supporting.length)}
              </span>
            </div>

            <div className="mission-trail">
              {supporting.map((project, index) => {
                const order = index + 2;
                const nodeStatus =
                  project.status === "completed" ? "complete" : "progress";

                return (
                  <motion.article
                    key={project.name}
                    className="mission-row"
                    data-flip={index % 2 === 1 ? "true" : undefined}
                    aria-label={project.name}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewport}
                    transition={{
                      duration: 0.55,
                      ease: easeOut,
                      delay: Math.min(index * 0.06, 0.2),
                    }}
                  >
                    <span
                      className="mission-rail-node"
                      data-status={nodeStatus}
                      aria-hidden="true"
                    >
                      <span />
                    </span>
                    <span
                      className="mission-branch"
                      data-status={nodeStatus}
                      aria-hidden="true"
                    />

                    <div className="mission-row__panel">
                      <div className="mission-row__media">
                        <div className="mission-viewport mission-viewport--thumb">
                          <MissionMedia
                            images={project.images}
                            name={project.name}
                            variant="thumb"
                          />
                        </div>
                      </div>

                      <div className="mission-row__body">
                        <div className="mission-row__eyebrow">
                          <span className="mission-row__code">
                            {pad(order)}
                          </span>
                          <span className="mission-row__cat">
                            {project.category}
                          </span>
                        </div>

                        <h3 className="mission-row__title">{project.name}</h3>
                        <p className="mission-row__desc">{project.deskrip}</p>

                        <MissionTech
                          tech={project.tech}
                          variant="row"
                        />

                        <MissionLinks project={project} compact />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
