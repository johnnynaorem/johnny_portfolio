import { motion } from "framer-motion";
import { HiAcademicCap, HiBadgeCheck } from "react-icons/hi";
import Section, { fadeUp, stagger } from "./Section";
import { education, certifications } from "../data/portfolio";

export default function Education() {
  return (
    <Section id="education" eyebrow="Where I learned" title="Education">
      <motion.div
        className="edu-grid"
        variants={stagger(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {education.map((e) => (
          <motion.div key={e.degree} className="card edu" variants={fadeUp} whileHover={{ y: -6 }}>
            <div className="edu-icon"><HiAcademicCap /></div>
            {e.period && <span className="period">{e.period}</span>}
            <h3>{e.degree}</h3>
            <h4>{e.school}</h4>
            {e.score && <p className="edu-score">{e.score}</p>}
            {e.details && <p>{e.details}</p>}
          </motion.div>
        ))}
      </motion.div>

      {certifications.length > 0 && (
        <>
          <h3 className="sub-title">Certifications</h3>
          <motion.div
            className="cert-grid"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {certifications.map((c) => (
              <motion.div key={c.name} className="card cert" variants={fadeUp}>
                <HiBadgeCheck />
                <div>
                  <strong>{c.name}</strong>
                  <span>{c.issuer} · {c.year}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </>
      )}
    </Section>
  );
}
