import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import Section, { fadeUp, stagger } from "./Section";
import { about, personal } from "../data/portfolio";
import { HiLocationMarker, HiMail } from "react-icons/hi";

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export default function About() {
  return (
    <Section id="about" eyebrow="Get to know me" title="About Me">
      <div className="about-grid">
        <motion.div
          className="about-text"
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {about.paragraphs.map((p, i) => (
            <motion.p key={i} variants={fadeUp}>{p}</motion.p>
          ))}
          <motion.div className="about-meta" variants={fadeUp}>
            <span><HiLocationMarker /> {personal.location}</span>
            <span><HiMail /> {personal.email}</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="stats"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {about.stats.map((s) => (
            <motion.div key={s.label} className="stat card" variants={fadeUp} whileHover={{ y: -6 }}>
              <strong className="gradient-text"><Counter value={s.value} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
