export const easeOut = [0.22, 1, 0.36, 1];

export const viewport = {
  // Run the reveal once; do not re-trigger when scrolling back up.
  once: true,
  amount: 0.18,
  margin: "0px 0px -8% 0px",
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const fadeRight = {
  hidden: { opacity: 0, x: 36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const staggerContainer = (staggerChildren = 0.12, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

export const cardReveal = {
  hidden: { opacity: 0, y: 48, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const revealUp = (reduce, delay = 0, distance = 18, duration = 0.7) => ({
  initial: reduce ? { opacity: 0 } : { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport,
  transition: {
    duration: reduce ? 0.25 : duration,
    ease: easeOut,
    delay: reduce ? 0 : delay,
  },
});
