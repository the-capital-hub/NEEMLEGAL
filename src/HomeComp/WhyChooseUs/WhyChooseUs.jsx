
import React from "react";
import { motion } from "framer-motion";
import {
  Gavel,
  FileText,
  MessageCircle,
  Handshake,
  ShieldCheck,
  Scale,
  ArrowUpRight,
} from "lucide-react";
import "./WhyChooseUs.css";

const reasons = [
  {
    number: "01",
    icon: Gavel,
    title: "Professional Approach",
    description:
      "Ethical, diligent and solution oriented legal representation with careful attention to every matter.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Document Focused Practice",
    description:
      "Careful legal drafting, document verification and thorough preparation of legal records.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Clear Communication",
    description:
      "Straightforward explanations and appropriate updates throughout the legal process.",
  },
  {
    number: "04",
    icon: Handshake,
    title: "Practical Legal Assistance",
    description:
      "Thoughtful legal guidance focused on realistic options and appropriate solutions.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Confidentiality",
    description:
      "Respectful and discreet handling of client information and legal matters.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-premium" id="why-choose-us">

      <div className="why-premium-bg" aria-hidden="true" />

      <div className="why-premium-container">

        {/* SECTION BRAND */}
        <motion.div
          className="why-premium-brand"
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span />
          <Scale size={26} strokeWidth={1.4} />
          <strong>NEEM LEGAL</strong>
          <span />
        </motion.div>

        {/* MAIN SECTION */}
        <div className="why-premium-grid">

          {/* IMAGE SIDE */}
          <motion.div
            className="why-premium-visual"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <div className="why-premium-image-wrap">
              <img
                src="/images/office-awards.png"
                alt="Awards and trophies displayed at the NEEM LEGAL office"
                className="why-premium-image"
                loading="lazy"
              />

              <div className="why-premium-image-overlay">
                <span>EXPERIENCE & RECOGNITION</span>
                <p>A Practice Built on Commitment</p>
              </div>

              <div className="why-image-corner top-left" />
              <div className="why-image-corner bottom-right" />
            </div>

            {/* EXPERIENCE DETAIL */}
            <div className="why-premium-experience">
              <div className="why-experience-symbol">
                <Scale size={28} strokeWidth={1.3} />
              </div>

              <div className="why-experience-main">
                <div className="why-experience-heading">
                  <strong>25+</strong>
                  <span>Years of Professional Experience</span>
                </div>
                <p>Adv. Shobha H.K. | B.Com., LL.B.</p>
              </div>

              <div className="why-experience-arrow">
                <ArrowUpRight size={21} />
              </div>
            </div>

            <p className="why-visual-caption">
              Professional practice led by experience and dedication.
            </p>
          </motion.div>

          {/* CONTENT SIDE */}
          <motion.div
            className="why-premium-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <span className="why-premium-eyebrow">
              TRUST BUILT THROUGH EXPERIENCE
            </span>

            <h2>
              Why Choose
              <br />
              <span>NEEM LEGAL?</span>
            </h2>

            <p className="why-premium-intro">
              Every legal matter deserves attention, clarity
              and thoughtful guidance. At NEEM LEGAL, we
              focus on professional assistance, careful
              preparation and a client focused approach.
            </p>

            <div className="why-premium-divider">
              <span />
              <i />
              <span />
            </div>

            {/* REASONS */}
            <div className="why-premium-reasons">
              {reasons.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    className="why-premium-reason"
                    key={item.number}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.09,
                    }}
                  >
                    <span className="why-reason-number">
                      {item.number}
                    </span>

                    <div className="why-reason-icon">
                      <Icon size={22} strokeWidth={1.55} />
                    </div>

                    <div className="why-reason-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <ArrowUpRight
                      className="why-reason-arrow"
                      size={17}
                    />
                  </motion.article>
                );
              })}
            </div>

          </motion.div>
        </div>

        {/* FOOT DETAIL */}
        <div className="why-premium-bottom">
          <span />
          <p>NEEM LEGAL · PROFESSIONAL LEGAL GUIDANCE</p>
          <span />
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
