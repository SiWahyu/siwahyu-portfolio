import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  anchorFromElement,
  anchorFromLayout,
  buildPath,
} from "./beamGeometry";

const NO_EXTRA_REFS = [];

const COMET_LAYERS = ["tail", "mid", "head"];
const COMET_START = { tail: 0.42, mid: 0.24, head: 0.075 };
const COMET_TRAVEL = 1.2;

function useBeamPaths(
  containerRef,
  specs,
  extraRefs = NO_EXTRA_REFS,
  layoutKey = "",
) {
  const [frame, setFrame] = useState({ width: 0, height: 0, paths: {} });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || !(container instanceof Element)) return undefined;

    let raf = 0;
    let debounce = 0;

    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const containerRect = container.getBoundingClientRect();
        if (!containerRect.width || !containerRect.height) return;

        const anchorFor = (anchor) => {
          if (!anchor) return null;
          const el = anchor.ref?.current;
          return anchor.layout
            ? anchorFromLayout(el, anchor.edge, containerRect)
            : anchorFromElement(el, anchor.edge, containerRect);
        };

        const paths = {};

        for (const spec of specs) {
          const start = anchorFor(spec.from);
          const end = anchorFor(spec.to);

          if (!start || !end) continue;

          const via = spec.via
            ? anchorFromElement(
                spec.via.ref?.current,
                spec.via.edge,
                containerRect,
              )
            : null;

          paths[spec.id] = buildPath(
            { shape: spec.shape, start, end, via },
            spec.cornerRadius ?? 14,
          );
        }

        setFrame({
          width: containerRect.width,
          height: containerRect.height,
          paths,
        });
      });
    };

    // Only re-measure on size changes, debounced so bursts of resize /
    // observer events collapse into a single pass.
    const scheduleMeasure = () => {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(measure, 140);
    };

    measure();

    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(container);

    for (const spec of specs) {
      const from = spec.from?.ref?.current;
      const to = spec.to?.ref?.current;
      const via = spec.via?.ref?.current;
      if (from instanceof Element) observer.observe(from);
      if (to instanceof Element) observer.observe(to);
      if (via instanceof Element) observer.observe(via);
    }

    for (const ref of extraRefs) {
      if (ref?.current instanceof Element) observer.observe(ref.current);
    }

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
  }, [containerRef, specs, extraRefs, layoutKey, mounted]);

  return frame;
}

function useCometScheduler({
  enabled,
  beamsRef,
  cometEls,
  speed,
  gapMs,
  maxConcurrent,
  onLaunch,
  onArrive,
}) {
  const launchRef = useRef(onLaunch);
  launchRef.current = onLaunch;
  const arriveRef = useRef(onArrive);
  arriveRef.current = onArrive;

  useEffect(() => {
    if (!enabled) return undefined;

    let cancelled = false;
    let timer = 0;
    let cursor = 0;
    const active = new Map();

    const launch = (beam) => {
      const els = cometEls.current[beam.id];
      const headEl = els?.head;
      if (!headEl) return false;

      const length = headEl.getTotalLength?.() ?? 0;
      if (!length) return false;

      // Constant speed: duration follows the path length, never a fixed
      // per-beam duration. COMET_TRAVEL is 1.2 path lengths (the dash
      // slides fully in and out).
      const duration = Math.max(240, (length * COMET_TRAVEL * 1000) / speed);
      const group = headEl.parentElement;

      group?.classList.add("is-pulsing");

      const animations = [];
      for (const layer of COMET_LAYERS) {
        const el = els[layer];
        if (!el) continue;
        animations.push(
          el.animate(
            [
              { strokeDashoffset: COMET_START[layer] },
              { strokeDashoffset: COMET_START[layer] - COMET_TRAVEL },
            ],
            { duration, easing: "linear", fill: "forwards" },
          ),
        );
      }

      if (!animations.length) {
        group?.classList.remove("is-pulsing");
        return false;
      }

      const record = { animations, group };
      active.set(beam.id, record);
      launchRef.current?.(beam);

      Promise.all(
        animations.map((animation) => animation.finished.catch(() => null)),
      ).then(() => {
        if (cancelled || active.get(beam.id) !== record) return;
        active.delete(beam.id);
        group?.classList.remove("is-pulsing");
        animations.forEach((animation) => animation.cancel());
        arriveRef.current?.(beam);
      });

      return true;
    };

    const tick = () => {
      timer = 0;
      if (cancelled) return;

      const beams = beamsRef.current;

      if (active.size < maxConcurrent && beams.length) {
        for (let attempt = 0; attempt < beams.length; attempt += 1) {
          const beam = beams[cursor % beams.length];
          cursor += 1;
          if (active.has(beam.id)) continue;
          if (launch(beam)) break;
        }
      }

      timer = window.setTimeout(tick, gapMs);
    };

    timer = window.setTimeout(tick, 260);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      for (const { animations, group } of active.values()) {
        group?.classList.remove("is-pulsing");
        animations.forEach((animation) => animation.cancel());
      }
      active.clear();
    };
  }, [enabled, beamsRef, cometEls, speed, gapMs, maxConcurrent]);
}

export default function NetworkBeams({
  containerRef,
  specs,
  activeId,
  activeCat,
  extraRefs,
  layoutKey,
  pulsesEnabled = false,
  pulseSpeed = 220,
  pulseGap = 300,
  maxConcurrentPulses = 4,
  onPulseLaunch,
  onPulseArrive,
}) {
  const frame = useBeamPaths(containerRef, specs, extraRefs, layoutKey);
  const cometEls = useRef({});

  const measured = useMemo(
    () => specs.filter((spec) => frame.paths[spec.id]),
    [specs, frame.paths],
  );

  const measuredRef = useRef(measured);
  measuredRef.current = measured;

  const setCometRef = (id, layer) => (el) => {
    let bucket = cometEls.current[id];
    if (!bucket) {
      bucket = {};
      cometEls.current[id] = bucket;
    }
    if (el) bucket[layer] = el;
    else delete bucket[layer];
  };

  useCometScheduler({
    enabled: pulsesEnabled && measured.length > 0,
    beamsRef: measuredRef,
    cometEls,
    speed: pulseSpeed,
    gapMs: pulseGap,
    maxConcurrent: maxConcurrentPulses,
    onLaunch: onPulseLaunch,
    onArrive: onPulseArrive,
  });

  if (!frame.width || !frame.height) return null;

  return (
    <svg
      className="tn-beams"
      width={frame.width}
      height={frame.height}
      viewBox={`0 0 ${frame.width} ${frame.height}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {measured.map((spec) => {
        const d = frame.paths[spec.id];
        const isActive = Boolean(spec.tech) && spec.tech === activeId;
        const isLit = Boolean(activeCat) && spec.cat === activeCat;

        return (
          <g
            key={spec.id}
            className="tn-beam"
            data-cat={spec.cat}
            data-kind={spec.kind}
            data-active={isActive ? "true" : undefined}
            data-lit={isLit ? "true" : undefined}
            style={{ "--tn-accent": spec.color }}
          >
            <path
              className="tn-path tn-draw tn-track"
              d={d}
              pathLength={1}
              style={{
                "--tn-grow-delay": `${spec.growDelay ?? 0}s`,
                "--tn-grow-dur": `${spec.growDur ?? 0.7}s`,
              }}
            />
            <path
              className="tn-path tn-draw tn-glow"
              d={d}
              pathLength={1}
              style={{
                "--tn-grow-delay": `${spec.growDelay ?? 0}s`,
                "--tn-grow-dur": `${spec.growDur ?? 0.7}s`,
              }}
            />
            <path
              className="tn-path tn-draw tn-core-line"
              d={d}
              pathLength={1}
              style={{
                "--tn-grow-delay": `${spec.growDelay ?? 0}s`,
                "--tn-grow-dur": `${spec.growDur ?? 0.7}s`,
              }}
            />

            {spec.comet !== false &&
              COMET_LAYERS.map((layer) => (
                <path
                  key={layer}
                  ref={setCometRef(spec.id, layer)}
                  className={`tn-path tn-comet tn-comet--${layer}`}
                  d={d}
                  pathLength={1}
                />
              ))}
          </g>
        );
      })}
    </svg>
  );
}
