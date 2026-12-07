import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { HiArrowDown, HiDocumentText } from "react-icons/hi";
import { personal } from "../data/portfolio";
import ResumeModal from "./ResumeModal";
import Avatar from "./Avatar";

function useTypewriter(words, speed = 80, pause = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((n) => n + 1);
    } else
      t = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed
      );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } } };
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const typed = useTypewriter(personal.roles);
  const { github, linkedin, twitter } = personal.socials;
  const [resumeOpen, setResumeOpen] = useState(false);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  return (
    <section id="home" className="hero">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="grid-overlay" />

      <motion.div className="hero-content" variants={container} initial="hidden" animate="show">
        <motion.span className="hero-badge" variants={item}>
          <span className="pulse" /> Available for opportunities
        </motion.span>

        <motion.h1 className="hero-title" variants={item}>
          Hi, I'm <span className="gradient-text">{personal.name}</span>
        </motion.h1>

        <motion.h2 className="hero-role" variants={item}>
          {typed}
          <span className="caret">|</span>
        </motion.h2>

        <motion.p className="hero-tagline" variants={item}>
          {personal.tagline}
        </motion.p>

        <motion.div className="hero-actions" variants={item}>
          <motion.a href="#projects" className="btn btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
            View My Work
          </motion.a>
          <motion.button
            type="button"
            className="btn btn-ghost"
            onClick={() => setResumeOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <HiDocumentText /> View Resume
          </motion.button>
        </motion.div>
        <ResumeModal open={resumeOpen} onClose={closeResume} />

        <motion.div className="hero-socials" variants={item}>
          {github && <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>}
          {linkedin && <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>}
          {twitter && <a href={twitter} target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter /></a>}
        </motion.div>
      </motion.div>

      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, duration: 1 }}>
        <div className="orbit orbit-1"><span>⚛</span></div>
        <div className="orbit orbit-2"><span>{"</>"}</span></div>
        <div className="orbit orbit-3"><span>⚡</span></div>
        <div className="avatar">
          <Avatar />
        </div>
      </motion.div>

      <motion.a
        href="#about"
        className="scroll-hint"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        aria-label="Scroll down"
      >
        <HiArrowDown />
      </motion.a>
    </section>
  );
}
