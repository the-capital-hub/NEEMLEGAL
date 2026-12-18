
import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Trophy,
  Users,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Achievements.css";

const highlights = [
  {
    icon: Trophy,
    title: "Professional",
    subtitle: "Recognition",
  },
  {
    icon: BriefcaseBusiness,
    title: "25+ Years",
    subtitle: "Legal Experience",
  },
  {
    icon: Users,
    title: "Client Focused",
    subtitle: "Approach",
  },
];

const galleryImages = [
  {
    src: "/images/office-awards.png",
    alt: "Awards and trophies at Neem Legal office",
    title: "Awards & Trophies",
    className: "gallery-image-one",
  },
  {
    src: "/images/office-certificates.png",
    alt: "Framed professional certificates",
    title: "Professional Certificates",
    className: "gallery-image-two",
  },
  {
    src: "/images/office-recognition.png",
    alt: "Professional appreciation and recognition letters",
    title: "Professional Recognition",
    className: "gallery-image-three",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const Achievements = () => {
  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="achievements-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >
          {/* BRAND */}
          <motion.div
            className="achievements-brand"
            variants={fadeUp}
          >
            <span className="brand-line" />
            <Award size={29} strokeWidth={1.5} />
            <span className="brand-name">NEEM LEGAL</span>
            <span className="brand-line" />
          </motion.div>

          {/* HEADING */}
          <motion.div variants={fadeUp}>
            <span className="achievements-eyebrow">
              EXPERIENCE & PROFESSIONAL JOURNEY
            </span>

            <h2 className="achievements-heading">
              Professional
              <br />
              Achievements &
              <br />
              <span>Recognition</span>
            </h2>

            <p className="achievements-description">
              A journey of consistent dedication, professional excellence
              and a strong commitment to providing reliable legal guidance
              and client focused services.
            </p>
          </motion.div>

          {/* EXPERIENCE */}
          <motion.div
            className="experience-highlight"
            variants={fadeUp}
          >
            <div className="experience-number">
              <span>25+</span>
              <small>Years</small>
            </div>

            <div className="experience-divider" />

            <div className="experience-text">
              <strong>Years of Professional</strong>
              <strong>Legal Experience</strong>
            </div>
          </motion.div>

          {/* HIGHLIGHTS */}
          <motion.div
            className="achievement-highlights"
            variants={fadeUp}
          >
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="achievement-highlight-item"
                  key={item.title}
                >
                  <Icon size={29} strokeWidth={1.5} />
                  <span>{item.title}</span>
                  <strong>{item.subtitle}</strong>
                </div>
              );
            })}
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeUp}>
            <Link
              to="/practice-areas"
              className="achievements-cta"
            >
              <span>Know More About Our Practice</span>
              <ArrowRight size={19} />
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT GALLERY */}
        <motion.div
          className="achievements-gallery"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
        >
          <div className="gallery-heading">
            <span>OUR PROFESSIONAL JOURNEY</span>
            <div />
          </div>

          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <motion.figure
                className={`achievement-image-card ${image.className}`}
                key={image.src}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="achievement-image-wrapper">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                  />
                </div>

                <figcaption>
                  <span>{image.title}</span>
                  <Award size={16} />
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
