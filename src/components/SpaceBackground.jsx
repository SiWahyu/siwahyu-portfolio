import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useEffect, useMemo, useState, memo } from "react";

const MemoizedParticles = memo(Particles);

const starPalette = ["#ffffff", "#d7ebff", "#c9f7ff", "#ffe6c8"];

const starAnimation = (calm, speed) => ({
  enable: !calm,
  speed,
  sync: false,
  startValue: "random",
});

const buildStarfield = ({
  total,
  far,
  mid,
  near,
  fpsLimit,
  retina,
  calm,
}) => ({
  fpsLimit,
  detectRetina: retina,
  background: { color: "transparent" },
  particles: {
    number: { value: total, density: { enable: false } },
    color: { value: starPalette },
    shape: { type: "circle" },
    size: { value: { min: 0.4, max: 1.7 } },
    opacity: {
      value: { min: 0.18, max: 0.85 },
      animation: starAnimation(calm, 0.6),
    },
    move: {
      enable: !calm,
      speed: 0.16,
      direction: "right",
      straight: true,
      outModes: { default: "out" },
    },
    zIndex: { value: 0 },
    groups: {
      far: {
        number: { value: far },
        size: { value: { min: 0.3, max: 0.85 } },
        opacity: {
          value: { min: 0.12, max: 0.42 },
          animation: starAnimation(calm, 0.4),
        },
        move: { enable: !calm, speed: 0.07 },
        color: { value: ["#bcd4ff", "#ffffff"] },
        zIndex: { value: 1 },
      },
      mid: {
        number: { value: mid },
        size: { value: { min: 0.7, max: 1.3 } },
        opacity: {
          value: { min: 0.3, max: 0.7 },
          animation: starAnimation(calm, 0.6),
        },
        move: { enable: !calm, speed: 0.15 },
        color: { value: ["#ffffff", "#d7ebff"] },
        zIndex: { value: 2 },
      },
      near: {
        number: { value: near },
        size: { value: { min: 1.2, max: 2.1 } },
        opacity: {
          value: { min: 0.55, max: 1 },
          animation: starAnimation(calm, 0.9),
        },
        move: { enable: !calm, speed: 0.24 },
        color: { value: ["#ffffff", "#c9f7ff", "#ffe6c8"] },
        zIndex: { value: 3 },
      },
    },
  },
  interactivity: {
    detectsOn: "window",
    events: {
      onHover: { enable: false },
      onClick: { enable: false },
      resize: true,
    },
  },
});

const crewmates = [
  {
    src: "/images/amongus/amongus_red.png",
    top: "23%",
    size: "clamp(46px, 4.2vw, 74px)",
    dur: "56s",
    delay: "-38s",
    left: "22vw",
    op: 0.92,
    blur: "0px",
    dir: "reverse",
    bob: "6.2s",
    bobDelay: "-1.0s",
    far: false,
  },
  {
    src: "/images/amongus/amongus_cyan.png",
    top: "15%",
    size: "clamp(30px, 2.8vw, 50px)",
    dur: "72s",
    delay: "-18s",
    left: "62vw",
    op: 0.55,
    blur: "0.4px",
    dir: "normal",
    bob: "7.6s",
    bobDelay: "-2.4s",
    far: true,
  },
  {
    src: "/images/amongus/amongus_pink.png",
    top: "32%",
    size: "clamp(42px, 3.8vw, 66px)",
    dur: "60s",
    delay: "-34s",
    left: "38vw",
    op: 0.82,
    blur: "0px",
    dir: "reverse",
    bob: "6.8s",
    bobDelay: "-0.6s",
    far: false,
  },
  {
    src: "/images/amongus/amongus_lime.png",
    top: "54%",
    size: "clamp(24px, 2vw, 38px)",
    dur: "82s",
    delay: "-52s",
    left: "80vw",
    op: 0.4,
    blur: "0.6px",
    dir: "normal",
    bob: "8.4s",
    bobDelay: "-3.2s",
    far: true,
  },
  {
    src: "/images/amongus/amongus_orange.png",
    top: "70%",
    size: "clamp(40px, 3.6vw, 60px)",
    dur: "66s",
    delay: "-12s",
    left: "30vw",
    op: 0.72,
    blur: "0px",
    dir: "normal",
    bob: "7.2s",
    bobDelay: "-2.0s",
    far: false,
  },
  {
    src: "/images/amongus/amongus_blue.png",
    top: "8%",
    size: "clamp(34px, 3vw, 52px)",
    dur: "76s",
    delay: "-45s",
    left: "48vw",
    op: 0.6,
    blur: "0.3px",
    dir: "reverse",
    bob: "8s",
    bobDelay: "-1.4s",
    far: false,
  },
  {
    src: "/images/amongus/amongus_green.png",
    top: "80%",
    size: "clamp(30px, 2.6vw, 46px)",
    dur: "63s",
    delay: "-27s",
    left: "68vw",
    op: 0.5,
    blur: "0.3px",
    dir: "normal",
    bob: "7.8s",
    bobDelay: "-3.6s",
    far: true,
  },
  {
    src: "/images/amongus/amongus_white.png",
    top: "44%",
    size: "clamp(26px, 2.2vw, 40px)",
    dur: "90s",
    delay: "-63s",
    left: "86vw",
    op: 0.35,
    blur: "0.7px",
    dir: "normal",
    bob: "9s",
    bobDelay: "-2.8s",
    far: true,
  },
];

function CrewmateField() {
  return (
    <div className="absolute inset-0">
      {crewmates.map((c) => (
        <div
          key={c.src}
          className="crew"
          data-far={c.far ? "true" : undefined}
          style={{
            "--crew-top": c.top,
            "--crew-size": c.size,
            "--crew-dur": c.dur,
            "--crew-delay": c.delay,
            "--crew-left": c.left,
            "--crew-op": c.op,
            "--crew-blur": c.blur,
            "--crew-dir": c.dir,
            "--crew-bob-dur": c.bob,
            "--crew-bob-delay": c.bobDelay,
          }}
        >
          <div className="crew__inner">
            <img
              src={c.src}
              alt=""
              width={205}
              height={267}
              draggable="false"
              decoding="async"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SpaceBackground() {
  const [ready, setReady] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 767px)").matches,
  );
  const [reduceMotion, setReduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMobile = (event) => setIsMobile(event.matches);
    const onMotion = (event) => setReduceMotion(event.matches);
    mobileQuery.addEventListener("change", onMobile);
    motionQuery.addEventListener("change", onMotion);
    return () => {
      mobileQuery.removeEventListener("change", onMobile);
      motionQuery.removeEventListener("change", onMotion);
    };
  }, []);

  const options = useMemo(
    () =>
      buildStarfield({
        total: isMobile ? 72 : 190,
        far: isMobile ? 44 : 110,
        mid: isMobile ? 18 : 55,
        near: isMobile ? 10 : 25,
        fpsLimit: isMobile ? 30 : 60,
        retina: !isMobile,
        calm: reduceMotion,
      }),
    [isMobile, reduceMotion],
  );

  return (
    <div
      className="cosmos pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="cosmos__nebula absolute inset-0" />
      {ready && (
        <MemoizedParticles
          id="tsparticles"
          options={options}
          className="absolute inset-0 h-full w-full"
        />
      )}
      <CrewmateField />
      <div className="cosmos__vignette absolute inset-0" />
    </div>
  );
}
