import { motion, useReducedMotion } from "motion/react";
import { revealUp } from "@/lib/motion";
import CopyButton from "./CopyButton";

const EmailCopy = ({ email }) => {
  const reduce = useReducedMotion();

  return (
    <motion.div {...revealUp(reduce, 0.08)} className="contact__direct">
      <a className="contact__email" href={`mailto:${email}`} translate="no">
        {email}
      </a>
      <CopyButton text={email} className="contact__copy" />
    </motion.div>
  );
};

export default EmailCopy;
