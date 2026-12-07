import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Section from "./Section";
import { experience } from "../data/portfolio";
import { HiBriefcase } from "react-icons/hi";

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="experience" eyebrow="My journey" title="Work Experience">
      <div className="timeline" ref={ref}>
        <div className="timeline-line">
          <motion.div className="timeline-fill" style={{ height }} />
        </div>

        {experience.map((e, i) => (
          <motion.div
            key={i}
            className={`timeline-item ${i % 2 ? "right" : "left"}`}
            initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="timeline-dot"><HiBriefcase /></span>
            <div className="card timeline-card">
              <span className="period">{e.period}</span>
              <h3>{e.role}</h3>
              <h4>{e.company}</h4>
              {e.about && <p className="timeline-about">{e.about}</p>}
              <ul>
                {e.points.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
              <div className="chips">
                {e.tech.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
