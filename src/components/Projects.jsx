import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { HiExternalLink, HiStar } from "react-icons/hi";
import Section from "./Section";
import { projects } from "../data/portfolio";

function TiltCard({ p }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.article
      layout
      className="project card"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35 }}
    >
      <div className="project-banner">
        <span>{p.title.split(" ").map((w) => w[0]).join("").slice(0, 3)}</span>
        {p.featured && <span className="featured"><HiStar /> Featured</span>}
      </div>
      <div className="project-body">
        <span className="project-cat">{p.category}</span>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="chips">
          {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
        {(p.github || p.live) && (
          <div className="project-links">
            {p.github && <a href={p.github} target="_blank" rel="noreferrer"><FaGithub /> Code</a>}
            {p.live && <a href={p.live} target="_blank" rel="noreferrer"><HiExternalLink /> {p.liveLabel || "Live"}</a>}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const cats = ["All", ...new Set(projects.map((p) => p.category))];
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section id="projects" eyebrow="Things I've built" title="Featured Projects">
      <div className="tabs">
        {cats.map((c) => (
          <button key={c} className={`tab ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)}>
            {c}
            {filter === c && <motion.span layoutId="proj-tab" className="tab-bg" />}
          </button>
        ))}
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {list.map((p) => <TiltCard key={p.title} p={p} />)}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
