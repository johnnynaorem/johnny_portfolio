import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "./Section";
import { skills } from "../data/portfolio";

function Ring({ level }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg className="ring" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r={r} className="ring-bg" />
      <motion.circle
        cx="32"
        cy="32"
        r={r}
        className="ring-fg"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c - (level / 100) * c }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
      <text x="32" y="36" textAnchor="middle">{level}%</text>
    </svg>
  );
}

export default function Skills() {
  const [tab, setTab] = useState(0);

  return (
    <Section id="skills" eyebrow="What I work with" title="Skills & Technologies">
      <div className="tabs">
        {skills.map((g, i) => (
          <button key={g.category} className={`tab ${tab === i ? "active" : ""}`} onClick={() => setTab(i)}>
            {g.category}
            {tab === i && <motion.span layoutId="skill-tab" className="tab-bg" />}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          className="skills-grid"
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
        >
          {skills[tab].items.map((s) => (
            <motion.div
              key={s.name}
              className="skill card"
              variants={{
                hidden: { opacity: 0, scale: 0.85, y: 20 },
                show: { opacity: 1, scale: 1, y: 0 },
              }}
              whileHover={{ y: -8, rotate: -1 }}
            >
              <Ring level={s.level} />
              <span>{s.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="marquee">
        <div className="marquee-track">
          {[...skills.flatMap((g) => g.items), ...skills.flatMap((g) => g.items)].map((s, i) => (
            <span key={i}>{s.name}</span>
          ))}
        </div>
      </div>
    </Section>
  );
}
