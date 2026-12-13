import { motion, useReducedMotion } from "motion/react";
import { revealUp } from "@/lib/motion";

const CardSocialMedia = ({ media, delay = 0 }) => {
  const reduce = useReducedMotion();

  return (
    <motion.a
      {...revealUp(reduce, delay, 12, 0.55)}
      className="contact__social-link"
      href={media.link}
      target="_blank"
      rel="noreferrer"
    >
      {media.name}
    </motion.a>
  );
};

export default CardSocialMedia;
