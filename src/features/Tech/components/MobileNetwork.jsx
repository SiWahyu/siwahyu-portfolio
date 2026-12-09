import {
  createRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import NetworkBeams from "./NetworkBeams";
import TechNode from "./TechNode";
import Core from "./Core";
import { burstNodeGroup, burstOrb, flashCore } from "./pulseFx";
import { CATEGORY_LABEL_KEYS, TECH_CATEGORIES } from "../techData";
import { usePageHidden, useTechInteraction } from "./hooks";

const TRUNK_TIMING = {
  backend: { growDelay: 0.12 },
  frontend: { growDelay: 0.3 },
  data: { growDelay: 0.48 },
};

const ENTRANCE_STAGGER = 0.08;

const PULSE_SPEED = 110;
const PULSE_GAP = 460;
const PULSE_MAX = 4;

export default function MobileNetwork() {
  const { t } = useTranslation();
  const stageRef = useRef(null);
  const coreRef = useRef(null);
  const spineTopRef = useRef(null);
  const dataGridRef = useRef(null);
  const dataEndRef = useRef(null);
  const junctionRefs = useMemo(
    () => Object.fromEntries(TECH_CATEGORIES.map((cat) => [cat.id, createRef()])),
    [],
  );
  const observedRefs = useMemo(() => [dataGridRef], [dataGridRef]);

  const inView = useInView(stageRef, {
    amount: 0.12,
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
    const timer = window.setTimeout(() => setPulsesOn(true), 1700);
    return () => window.clearTimeout(timer);
  }, [armed, reduceMotion]);

  const running = Boolean(inView && pulsesOn && !reduceMotion && !pageHidden);
  const paused = !inView || pageHidden;
  const { activeId, activeCat, handlersFor } = useTechInteraction();

  const handlePulseLaunch = useCallback(() => {
    flashCore(coreRef.current);
  }, []);

  const handlePulseArrive = useCallback((spec) => {
    const el = spec.to?.ref?.current;
    const section = el?.closest?.(".tn-mobile__cat");
    if (!section) return;
    const junction = section.querySelector(".tn-mobile__junction");
    if (junction) burstOrb(junction);
    burstNodeGroup(section);
  }, []);

  const beams = useMemo(
    () =>
      TECH_CATEGORIES.map((cat) => {
        const trunk = TRUNK_TIMING[cat.id];
        return {
          id: `rail-${cat.id}`,
          cat: cat.id,
          tech: null,
          kind: "trunk",
          shape: "rail",
          from: { ref: coreRef, edge: "bottom" },
          to:
            cat.id === "data"
              ? { ref: dataEndRef, edge: "bottom" }
              : { ref: junctionRefs[cat.id], edge: "top" },
          via: { ref: spineTopRef, edge: "top" },
          color: cat.accent,
          growDelay: trunk.growDelay,
          growDur: 0.72,
        };
      }),
    [coreRef, dataEndRef, junctionRefs],
  );

  return (
    <div
      ref={stageRef}
      className="tn-stage tn-stage--mobile"
      data-armed={armed ? "true" : undefined}
      data-running={running ? "true" : undefined}
      data-paused={paused ? "true" : undefined}
      data-active={activeId ?? undefined}
      data-active-cat={activeCat ?? undefined}
    >
      <Core
        coreRef={coreRef}
        className="tn-core--mobile"
      />

      <div className="tn-mobile">
        <span ref={spineTopRef} className="tn-mobile__spine-top" />
        <span className="tn-mobile__rail" aria-hidden="true" />

        {TECH_CATEGORIES.map((cat, catIndex) => {
          const trunk = TRUNK_TIMING[cat.id];
          const isData = cat.id === "data";
          return (
            <section
              key={cat.id}
              className="tn-mobile__cat"
              aria-label={t(CATEGORY_LABEL_KEYS[cat.id])}
              style={{ "--tn-accent": cat.accent }}
            >
              <div className="tn-mobile__head" aria-hidden="true">
                <span ref={junctionRefs[cat.id]} className="tn-mobile__junction">
                  <span className="tn-orb tn-orb--glow" />
                  <span className="tn-orb tn-orb--ring" />
                  <span className="tn-orb tn-orb--core" />
                  <span className="tn-orb tn-orb--flash" />
                  <span className="tn-orb tn-orb--ripple" />
                </span>
                <span className="tn-mobile__label">
                  {t(CATEGORY_LABEL_KEYS[cat.id])}
                </span>
              </div>

              <ul
                ref={isData ? dataGridRef : undefined}
                className="tn-mobile__nodes"
              >
                {cat.techs.map((tech, techIndex) => {
                  const isActive = activeId === tech.id;
                  return (
                    <li key={tech.id} className="tn-mobile__cell">
                      <TechNode
                        variant="card"
                        tech={tech}
                        categoryLabel={t(CATEGORY_LABEL_KEYS[cat.id])}
                        accent={cat.accent}
                        active={isActive}
                        dim={Boolean(activeId) && !isActive}
                        entranceDelay={
                          trunk.growDelay +
                          0.2 +
                          catIndex * ENTRANCE_STAGGER +
                          techIndex * ENTRANCE_STAGGER
                        }
                        handlers={handlersFor(tech.id)}
                      />
                    </li>
                  );
                })}
              </ul>

              {isData && (
                <span
                  ref={dataEndRef}
                  className="tn-mobile__spine-end"
                  aria-hidden="true"
                />
              )}
            </section>
          );
        })}
      </div>

      <NetworkBeams
        containerRef={stageRef}
        specs={beams}
        activeId={activeId}
        activeCat={activeCat}
        extraRefs={observedRefs}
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
