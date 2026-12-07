import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiChevronLeft, HiChevronRight } from "react-icons/hi";
import Section, { fadeUp, stagger } from "./Section";
import { gallery } from "../data/portfolio";

function Lightbox({ photos, index, onClose, onNav }) {
  const touchX = useRef(null);
  const photo = photos[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onNav]);

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) onNav(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return createPortal(
    <motion.div
      className="lightbox"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Close" autoFocus>
        <HiX />
      </button>
      {photos.length > 1 && (
        <>
          <button className="lightbox-btn lightbox-prev" onClick={(e) => { e.stopPropagation(); onNav(-1); }} aria-label="Previous photo">
            <HiChevronLeft />
          </button>
          <button className="lightbox-btn lightbox-next" onClick={(e) => { e.stopPropagation(); onNav(1); }} aria-label="Next photo">
            <HiChevronRight />
          </button>
        </>
      )}

      <AnimatePresence mode="wait">
        <motion.figure
          key={photo.src}
          className="lightbox-figure"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
        >
          <img src={photo.src} alt={photo.caption || "Photo"} />
          <figcaption>
            {photo.caption && <span>{photo.caption}</span>}
            {photos.length > 1 && <small>{index + 1} / {photos.length}</small>}
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>,
    document.body
  );
}

export default function Gallery() {
  const [failed, setFailed] = useState(() => new Set());
  const [active, setActive] = useState(null);
  const photos = gallery.filter((p) => !failed.has(p.src));

  const close = useCallback(() => setActive(null), []);
  const nav = useCallback(
    (step) => setActive((i) => (i == null ? i : (i + step + photos.length) % photos.length)),
    [photos.length]
  );

  if (photos.length === 0) return null;

  return (
    <Section id="gallery" eyebrow="Beyond the code" title="Gallery">
      <motion.div
        className="gallery-grid"
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {photos.map((p, i) => (
          <motion.button
            key={p.src}
            type="button"
            className="gallery-item"
            variants={fadeUp}
            onClick={() => setActive(i)}
            aria-label={p.caption ? `View photo: ${p.caption}` : "View photo"}
          >
            <img
              src={p.src}
              alt={p.caption || "Photo"}
              loading="lazy"
              onError={() => setFailed((s) => new Set(s).add(p.src))}
            />
            {p.caption && <span className="gallery-caption">{p.caption}</span>}
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {active != null && photos[active] && (
          <Lightbox photos={photos} index={active} onClose={close} onNav={nav} />
        )}
      </AnimatePresence>
    </Section>
  );
}
