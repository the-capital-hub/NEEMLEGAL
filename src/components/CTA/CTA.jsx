import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./CTA.css";
export default function CTA() {
  return (
    <section className="cta">
      <div className="cta-glow" />
      <div className="cta-orbit cta-orbit-one" />
      <div className="cta-orbit cta-orbit-two" />
      <div className="cta-brand-mark">
        <span>NEEM LEGAL</span>
        <small>LEGAL SERVICES · BENGALURU</small>
      </div>
      <motion.div
        className="container cta-inner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="cta-eyebrow">
          <span />
          <p>Consultation Enquiry</p>
          <span />
        </div>
        <h2>
          Let’s discuss <em>your legal matter.</em>
        </h2>
        <p className="cta-description">
          Please contact the office with a brief description of the matter and
          relevant documents, where appropriate.
        </p>
        <div className="cta-actions">
          <Link to="/consultation" className="cta-primary">
            <span>Book a Consultation</span>
            <b>↗</b>
          </Link>
          <Link to="/contact" className="cta-secondary">
            <span>Contact the Office</span>
            <b>→</b>
          </Link>
        </div>
        <div className="cta-bottom">
          <span>PROFESSIONAL</span>
          <i />
          <span>CONFIDENTIAL</span>
          <i />
          <span>PRACTICAL</span>
        </div>
      </motion.div>
    </section>
  );
}
