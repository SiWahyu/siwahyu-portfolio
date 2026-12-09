const ARRIVAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function flashCore(coreEl) {
  const mark = coreEl?.querySelector?.(".tn-core__mark");
  if (!mark) return;

  mark.animate(
    [
      { opacity: 0.9, transform: "scale(1)" },
      { opacity: 1, transform: "scale(1.14)", offset: 0.4 },
      { opacity: 0.9, transform: "scale(1)" },
    ],
    { duration: 520, easing: ARRIVAL_EASE },
  );
}

export function burstOrb(el) {
  if (!el) return;

  el.querySelector(".tn-orb--flash")?.animate(
    [
      { opacity: 0, transform: "scale(0.8)" },
      { opacity: 1, transform: "scale(1.22)", offset: 0.16 },
      { opacity: 0, transform: "scale(1)", offset: 1 },
    ],
    { duration: 640, easing: ARRIVAL_EASE },
  );

  el.querySelector(".tn-orb--ripple")?.animate(
    [
      { opacity: 0.85, transform: "scale(1)" },
      { opacity: 0, transform: "scale(2.2)" },
    ],
    { duration: 660, easing: ARRIVAL_EASE },
  );
}

export function burstNode(el) {
  const pulse = el?.querySelector?.(".tn-node__pulse");
  if (!pulse) return;

  pulse.animate(
    [
      { opacity: 0, transform: "scale(0.98)" },
      { opacity: 0.6, transform: "scale(1.03)", offset: 0.35 },
      { opacity: 0, transform: "scale(1.12)" },
    ],
    { duration: 640, easing: ARRIVAL_EASE },
  );
}

export function burstNodeGroup(section) {
  if (!section) return;

  section.querySelectorAll(".tn-node__pulse").forEach((pulse, index) => {
    pulse.animate(
      [
        { opacity: 0, transform: "scale(0.98)" },
        { opacity: 0.55, transform: "scale(1.02)", offset: 0.3 },
        { opacity: 0, transform: "scale(1.1)" },
      ],
      { duration: 600, easing: ARRIVAL_EASE, delay: index * 26 },
    );
  });
}
