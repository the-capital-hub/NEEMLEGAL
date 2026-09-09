import { motion } from "framer-motion";
import "./PageHero.css";

export default function PageHero({ eyebrow, title, copy }) {
  return (
    <section className="page-hero">
      <div className="page-hero-pattern" />
      <div className="page-hero-glow page-hero-glow-one" />
      <div className="page-hero-glow page-hero-glow-two" />

      <div className="page-hero-side">
        <span>NEEM LEGAL</span>
        <span>LEGAL · BENGALURU</span>
      </div>

      <div className="container page-hero-container">
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.85,
            ease: [0.2, 0.8, 0.2, 1],
          }}
        >
          <div className="page-hero-eyebrow">
            <span />
            <p>{eyebrow}</p>
          </div>

          <h1 className="display">
            {title}
          </h1>

          <div className="page-hero-bottom">
            <span className="page-hero-line" />

            <p>{copy}</p>

            <span className="page-hero-mark">✦</span>
          </div>
        </motion.div>
      </div>

      <div className="page-hero-visual" aria-hidden="true">
        <div className="page-hero-visual-image" />
        <div className="page-hero-visual-label"><strong>न्याय</strong><span>INDIA · LEGAL COUNSEL</span></div>
        <div className="page-hero-art" aria-hidden="true">
          <div className="page-hero-seal">§<span>NEEM LEGAL</span></div>
          <svg viewBox="0 0 180 130"><path d="M90 16v72M50 40h80M35 41 18 78h34L35 41zm110 0-17 37h34l-17-37zM50 78h-8M130 78h8M60 92h60"/></svg>
        </div>
      </div>
      <div className="page-hero-number">01</div>
    </section>
  );
}