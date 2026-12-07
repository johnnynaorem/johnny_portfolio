import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiDownload, HiExternalLink, HiX, HiDocumentText } from "react-icons/hi";
import { personal } from "../data/portfolio";

// Most mobile browsers can't render a PDF inside an <iframe>; they report
// pdfViewerEnabled = false. In that case we show open/download actions instead.
const canEmbedPdf = () =>
  typeof navigator !== "undefined" && navigator.pdfViewerEnabled !== false;

export default function ResumeModal({ open, onClose }) {
  const closeRef = useRef(null);
  const fileName = personal.resumeUrl.split("/").pop();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="resume-overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="resume-modal card"
            role="dialog"
            aria-modal="true"
            aria-label={`${personal.name} — Resume`}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="resume-head">
              <div className="resume-title">
                <HiDocumentText />
                <div>
                  <strong>{personal.name}</strong>
                  <small>{personal.title}</small>
                </div>
              </div>
              <div className="resume-actions">
                <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" aria-label="Open in new tab">
                  <HiExternalLink /> <span>Open</span>
                </a>
                <a href={personal.resumeUrl} download={fileName} className="btn btn-primary btn-sm" aria-label="Download resume">
                  <HiDownload /> <span>Download</span>
                </a>
                <button ref={closeRef} className="resume-close" onClick={onClose} aria-label="Close resume">
                  <HiX />
                </button>
              </div>
            </header>

            <div className="resume-body">
              {canEmbedPdf() ? (
                <iframe
                  src={`${personal.resumeUrl}#view=FitH&navpanes=0`}
                  title={`${personal.name} — Resume`}
                />
              ) : (
                <div className="resume-fallback">
                  <HiDocumentText />
                  <p>Your browser can't preview the PDF here.</p>
                  <div className="resume-fallback-actions">
                    <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                      <HiExternalLink /> Open Resume
                    </a>
                    <a href={personal.resumeUrl} download={fileName} className="btn btn-ghost">
                      <HiDownload /> Download
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
