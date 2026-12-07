import { useState } from "react";
import { motion } from "framer-motion";
import { HiMail, HiPhone, HiLocationMarker, HiPaperAirplane } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Section, { fadeUp, stagger } from "./Section";
import { personal } from "../data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Opens the visitor's email app. Swap for EmailJS / Formspree for in-page sending.
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const info = [
    { icon: <HiMail />, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: <HiPhone />, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
    { icon: <HiLocationMarker />, label: "Location", value: personal.location },
  ];

  return (
    <Section id="contact" eyebrow="Let's talk" title="Get In Touch">
      <div className="contact-grid">
        <motion.div
          className="contact-info"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.p variants={fadeUp} className="contact-lead">
            Have a project, a role, or just want to say hi? My inbox is always open — I'll get back to you as soon as I can.
          </motion.p>
          {info.map((i) => (
            <motion.a key={i.label} href={i.href} className="card info-row" variants={fadeUp} whileHover={{ x: 8 }}>
              <span className="info-icon">{i.icon}</span>
              <div>
                <small>{i.label}</small>
                <strong>{i.value}</strong>
              </div>
            </motion.a>
          ))}
          <motion.div className="hero-socials" variants={fadeUp}>
            {personal.socials.github && <a href={personal.socials.github} target="_blank" rel="noreferrer"><FaGithub /></a>}
            {personal.socials.linkedin && <a href={personal.socials.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /></a>}
          </motion.div>
        </motion.div>

        <motion.form
          className="card contact-form"
          onSubmit={submit}
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="field">
            <input required value={form.name} onChange={update("name")} placeholder=" " id="name" />
            <label htmlFor="name">Your Name</label>
          </div>
          <div className="field">
            <input required type="email" value={form.email} onChange={update("email")} placeholder=" " id="email" />
            <label htmlFor="email">Your Email</label>
          </div>
          <div className="field">
            <textarea required rows="5" value={form.message} onChange={update("message")} placeholder=" " id="message" />
            <label htmlFor="message">Message</label>
          </div>
          <motion.button type="submit" className="btn btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            Send Message <HiPaperAirplane />
          </motion.button>
        </motion.form>
      </div>
    </Section>
  );
}
