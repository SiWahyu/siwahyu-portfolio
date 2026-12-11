import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const ease = [0.23, 1, 0.32, 1];

export default function MissionMedia({
  images = [],
  name = "",
  variant = "thumb",
  autoAdvance = false,
}) {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  const total = images.length || 1;
  const hasMultiple = images.length > 1;
  const current = images[index] ?? images[0];
  const featured = variant === "featured";

  const go = useCallback(
    (delta) => setIndex((i) => (i + delta + total) % total),
    [total],
  );

  useEffect(() => {
    if (index > total - 1) setIndex(0);
  }, [total, index]);

  useEffect(() => {
    if (!autoAdvance || !hasMultiple || reduce || hovered || open) {
      return undefined;
    }
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % total),
      4800,
    );
    return () => window.clearInterval(timer);
  }, [autoAdvance, hasMultiple, reduce, hovered, open, total]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trigger = triggerRef.current;

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    };

    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 20);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.({ preventScroll: true });
    };
  }, [open, go]);

  if (!current) return null;

  return (
    <div
      className={`mission-media mission-media--${variant}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        ref={triggerRef}
        type="button"
        className="mission-media__zoom"
        onClick={() => setOpen(true)}
        aria-label={`${t("project.ui.preview")} ${name}`}
      >
        {featured ? (
          <img
            src={current}
            alt=""
            className="mission-media__ambient"
            aria-hidden="true"
            draggable="false"
          />
        ) : null}
        <AnimatePresence initial={false}>
          <motion.img
            key={current}
            src={current}
            alt={`${name} — ${t("project.ui.preview")} ${index + 1}`}
            className="mission-media__img"
            loading={featured ? "eager" : "lazy"}
            decoding="async"
            draggable="false"
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.45, ease }}
          />
        </AnimatePresence>
        <span className="mission-media__veil" aria-hidden="true" />
        {!featured && hasMultiple ? (
          <span className="mission-media__count">
            <Images size={13} aria-hidden="true" />
            {total}
          </span>
        ) : null}
        <span className="mission-media__expand" aria-hidden="true">
          <Maximize2 size={15} />
        </span>
      </button>

      {featured && hasMultiple ? (
        <>
          <button
            type="button"
            className="mission-media__nav mission-media__nav--prev"
            onClick={() => go(-1)}
            aria-label={t("project.ui.previous")}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="mission-media__nav mission-media__nav--next"
            onClick={() => go(1)}
            aria-label={t("project.ui.next")}
          >
            <ChevronRight size={20} />
          </button>
          <span className="mission-media__counter" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
            <span> / {String(total).padStart(2, "0")}</span>
          </span>
        </>
      ) : null}

      {createPortal(
        <AnimatePresence>
          {open ? (
            <motion.div
              className="mission-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={`${t("project.ui.preview")} ${name}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2, ease }}
              onClick={() => setOpen(false)}
            >
              <motion.figure
                className="mission-lightbox__figure"
                onClick={(event) => event.stopPropagation()}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: reduce ? 0 : 0.24, ease }}
              >
                <img
                  src={current}
                  alt={`${name} — ${t("project.ui.preview")} ${index + 1}`}
                  className="mission-lightbox__img"
                />
                <figcaption className="mission-lightbox__caption">
                  <span>{name}</span>
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                </figcaption>
              </motion.figure>

              {hasMultiple ? (
                <>
                  <button
                    type="button"
                    className="mission-lightbox__nav mission-lightbox__nav--prev"
                    onClick={(event) => {
                      event.stopPropagation();
                      go(-1);
                    }}
                    aria-label={t("project.ui.previous")}
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    type="button"
                    className="mission-lightbox__nav mission-lightbox__nav--next"
                    onClick={(event) => {
                      event.stopPropagation();
                      go(1);
                    }}
                    aria-label={t("project.ui.next")}
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              ) : null}

              <button
                ref={closeRef}
                type="button"
                className="mission-lightbox__close"
                onClick={() => setOpen(false)}
                aria-label={t("project.ui.close")}
              >
                <X size={20} />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
