import {
  createRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import NetworkBeams from "./NetworkBeams";
import TechNode from "./TechNode";
import Core from "./Core";
import { layoutCenter } from "./beamGeometry";
import { burstNode, burstOrb, flashCore } from "./pulseFx";
import {
  CATEGORY_LABEL_KEYS,
  TECH_CATEGORIES,
} from "../techData";
import { usePageHidden, useTechInteraction } from "./hooks";

const TRUNK_TIMING = {
  backend: { growDelay: 0.12 },
  frontend: { growDelay: 0.24 },
  data: { growDelay: 0.36 },
};

const BRANCH_TIMING = {
  go: { growDelay: 0.95 },
  php: { growDelay: 1.02 },
  laravel: { growDelay: 1.09 },
  javascript: { growDelay: 1.12 },
  react: { growDelay: 1.19 },
  next: { growDelay: 1.26 },
  tailwind: { growDelay: 1.33 },
  postgre: { growDelay: 1.3 },
  mysql: { growDelay: 1.37 },
  github: { growDelay: 1.44 },
};

const PULSE_SPEED = 220;
const PULSE_GAP = 300;
const PULSE_MAX = 4;

const EDGES = {
  backend: { core: "left", hub: "right", node: "right" },
  frontend: { core: "right", hub: "left", node: "left" },
  data: { core: "bottom", hub: "top", node: "top" },
};

const HUB_AXIS = {
  backend: "y",
  frontend: "y",
  data: "x",
};

export default function DesktopNetwork() {
  const { t } = useTranslation();
  const stageRef = useRef(null);
  const coreRef = useRef(null);
  const coreRingRef = useRef(null);
  const hubRefs = useMemo(
    () => Object.fromEntries(TECH_CATEGORIES.map((cat) => [cat.id, createRef()])),
    [],
  );
  const nodeRefs = useMemo(
    () =>
      Object.fromEntries(
        TECH_CATEGORIES.flatMap((cat) =>
          cat.techs.map((tech) => [tech.id, createRef()]),
        ),
      ),
    [],
  );

  const inView = useInView(stageRef, {
    amount: 0.15,
    margin: "0px 0px -8% 0px",
  });
  const reduceMotion = useReducedMotion();
  const pageHidden = usePageHidden();
  const [armed, setArmed] = useState(false);
  const [pulsesOn, setPulsesOn] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setArmed(true);
      return;
    }
    if (inView) setArmed(true);
  }, [inView, reduceMotion]);

  useEffect(() => {
    if (!armed || reduceMotion) return undefined;
    const timer = window.setTimeout(() => setPulsesOn(true), 1850);
    return () => window.clearTimeout(timer);
  }, [armed, reduceMotion]);

  const [hubOrigin, setHubOrigin] = useState({});
  const [stageWidth, setStageWidth] = useState(0);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    let raf = 0;
    let debounce = 0;

    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const stageRect = stage.getBoundingClientRect();
        if (!stageRect.width || !stageRect.height) return;

        setStageWidth((current) =>
          Math.abs(current - stageRect.width) < 0.01
            ? current
            : stageRect.width,
        );

        const next = {};

        for (const cat of TECH_CATEGORIES) {
          const centers = cat.techs
            .map((tech) => nodeRefs[tech.id]?.current)
            .filter(Boolean)
            .map((el) => layoutCenter(el, stageRect))
            .filter(Boolean)
            .map(([x, y]) => ({ x, y }));

          if (!centers.length) continue;

          const middle =
            centers.length % 2 === 1
              ? centers[(centers.length - 1) / 2]
              : {
                  x:
                    (centers[centers.length / 2 - 1].x +
                      centers[centers.length / 2].x) /
                    2,
                  y:
                    (centers[centers.length / 2 - 1].y +
                      centers[centers.length / 2].y) /
                    2,
                };

          next[cat.id] = {
            x: middle.x,
            y: middle.y,
          };
        }

        setHubOrigin((current) =>
          JSON.stringify(current) === JSON.stringify(next) ? current : next,
        );
      });
    };

    const scheduleMeasure = () => {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(measure, 140);
    };

    measure();

    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(stage);

    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("orientationchange", scheduleMeasure);
    document.fonts?.ready?.then(scheduleMeasure);

    return () => {
      window.clearTimeout(debounce);
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("orientationchange", scheduleMeasure);
    };
  }, [nodeRefs]);

  const hubLayoutKey = useMemo(
    () => JSON.stringify({ hubOrigin, stageWidth }),
    [hubOrigin, stageWidth],
  );

  const axisY = useMemo(() => {
    const backend = hubOrigin.backend?.y;
    const frontend = hubOrigin.frontend?.y;
    if (backend == null || frontend == null) return null;
    return (backend + frontend) / 2;
  }, [hubOrigin]);

  const hubOffset = stageWidth ? stageWidth * 0.26 : 0;

  const coreStyle = axisY == null ? undefined : { top: `${axisY}px` };

  const running = Boolean(inView && pulsesOn && !reduceMotion && !pageHidden);
  const paused = !inView || pageHidden;
  const { activeId, activeCat, handlersFor } = useTechInteraction();

  const handlePulseLaunch = useCallback((spec) => {
    if (spec.kind === "trunk") flashCore(coreRef.current);
  }, []);

  const handlePulseArrive = useCallback((spec) => {
    const el = spec.to?.ref?.current;
    if (!el) return;
    if (spec.kind === "trunk") burstOrb(el);
    else burstNode(el);
  }, []);

  const beams = useMemo(
    () =>
      TECH_CATEGORIES.flatMap((cat) => {
        const trunk = TRUNK_TIMING[cat.id];
        const edges = EDGES[cat.id];
        const list = [
          {
            id: `trunk-${cat.id}`,
            cat: cat.id,
            tech: null,
            kind: "trunk",
            shape: "line",
            from: {
              ref: cat.id === "data" ? coreRef : coreRingRef,
              edge: edges.core,
            },
            to: { ref: hubRefs[cat.id], edge: edges.hub },
            color: cat.accent,
            growDelay: trunk.growDelay,
            growDur: 0.75,
          },
        ];

        for (const tech of cat.techs) {
          const timing = BRANCH_TIMING[tech.id];
          list.push({
            id: `branch-${tech.id}`,
            cat: cat.id,
            tech: tech.id,
            kind: "branch",
            shape: cat.id === "data" ? "elbowV" : "elbowH",
            from: { ref: hubRefs[cat.id], edge: edges.hub === "right" ? "left" : edges.hub === "left" ? "right" : "bottom" },
            to: { ref: nodeRefs[tech.id], edge: edges.node, layout: true },
            color: cat.accent,
            growDelay: timing.growDelay,
            growDur: 0.6,
          });
        }

        return list;
      }),
    [coreRef, coreRingRef, hubRefs, nodeRefs],
  );

  return (
    <div
      ref={stageRef}
      className="tn-stage tn-stage--desktop"
      data-armed={armed ? "true" : undefined}
      data-running={running ? "true" : undefined}
      data-paused={paused ? "true" : undefined}
      data-active={activeId ?? undefined}
      data-active-cat={activeCat ?? undefined}
    >
      <Core
        coreRef={coreRef}
        ringRef={coreRingRef}
        className="tn-core--desktop"
        style={coreStyle}
      />

      {TECH_CATEGORIES.map((cat) => {
        const origin = hubOrigin[cat.id];
        const hubStyle = { "--tn-accent": cat.accent };
        if (HUB_AXIS[cat.id] === "x") {
          if (origin) hubStyle.left = `${origin.x}px`;
        } else if (axisY != null && hubOffset > 0) {
          const sign = cat.id === "backend" ? "-" : "+";
          hubStyle.left = "50%";
          hubStyle.top = `${axisY}px`;
          hubStyle.translate = `calc(-50% ${sign} ${hubOffset}px) -50%`;
        }
        return (
          <div
            key={cat.id}
            ref={hubRefs[cat.id]}
            className={`tn-hub tn-hub--${cat.id}`}
            style={hubStyle}
            aria-hidden="true"
          >
            <span className="tn-orb tn-orb--glow" />
            <span className="tn-orb tn-orb--ring" />
            <span className="tn-orb tn-orb--core" />
            <span className="tn-orb tn-orb--flash" />
            <span className="tn-orb tn-orb--ripple" />
            <span className="tn-hub__label">
              {t(CATEGORY_LABEL_KEYS[cat.id])}
            </span>
          </div>
        );
      })}

      {TECH_CATEGORIES.map((cat) => (
        <div
          key={cat.id}
          className={`tn-cluster tn-cluster--${cat.id}`}
          role="group"
          aria-label={t(CATEGORY_LABEL_KEYS[cat.id])}
        >
          {cat.techs.map((tech) => {
            const timing = BRANCH_TIMING[tech.id];
            const isActive = activeId === tech.id;
            return (
              <TechNode
                key={tech.id}
                tech={tech}
                categoryLabel={t(CATEGORY_LABEL_KEYS[cat.id])}
                accent={cat.accent}
                anchorRef={nodeRefs[tech.id]}
                active={isActive}
                dim={Boolean(activeId) && !isActive}
                entranceDelay={timing.growDelay + 0.2}
                handlers={handlersFor(tech.id)}
              />
            );
          })}
        </div>
      ))}

      <NetworkBeams
        containerRef={stageRef}
        specs={beams}
        activeId={activeId}
        activeCat={activeCat}
        layoutKey={hubLayoutKey}
        pulsesEnabled={running}
        pulseSpeed={PULSE_SPEED}
        pulseGap={PULSE_GAP}
        maxConcurrentPulses={PULSE_MAX}
        onPulseLaunch={handlePulseLaunch}
        onPulseArrive={handlePulseArrive}
      />
    </div>
  );
}
