import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Avatar from "./components/Avatar";
import { personal } from "./data/portfolio";

function Loader() {
  return (
    <motion.div className="loader" exit={{ opacity: 0, transition: { duration: 0.5 } }}>
      <motion.span
        className="loader-mark"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.6, 1.1, 1], opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <Avatar alt="" />
      </motion.span>
    </motion.div>
  );
}

function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div className="cursor-glow" style={{ transform: `translate(${pos.x - 200}px, ${pos.y - 200}px)` }} />;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    document.title = `${personal.name} | ${personal.title}`;
  }, []);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      {!loading && (
        <>
          <CursorGlow />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Gallery />
            <Contact />
          </main>
          <footer className="footer">
            <p>Copyright © {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
            <p className="footer-note">Designed & built by {personal.name} with React & Framer Motion.</p>
          </footer>
        </>
      )}
    </>
  );
}
