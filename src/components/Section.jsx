import { motion } from "framer-motion";

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export const stagger = (delay = 0.1) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay } },
});

export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <motion.div
        className="section-head"
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        <motion.span className="eyebrow" variants={fadeUp}>
          {eyebrow}
        </motion.span>
        <motion.h2 className="section-title" variants={fadeUp}>
          {title}
        </motion.h2>
        <motion.div className="title-bar" variants={fadeUp} />
      </motion.div>
      {children}
    </section>
  );
}
