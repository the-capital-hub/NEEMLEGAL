
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  GraduationCap,
  Award,
  UsersRound,
  ArrowRight,
  Scale,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./About.css";

const highlights = [
  {
    icon: GraduationCap,
    title: "Qualifications",
    description: "B.Com., LL.B.",
  },
  {
    icon: Award,
    title: "25 Years",
    description: "of Legal Experience",
  },
  {
    icon: UsersRound,
    title: "Practice Philosophy",
    description: "Professional, Practical and Client Focused",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.2 },
        variants: fadeUp,
      };

  return (
    <section className="about-section" id="about">
      <div className="about-background-overlay" />

      <div className="about-container">
        {/* Advocate Profile */}
        <motion.div
          className="about-profile"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -35 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          <div className="about-image-frame">
            <div className="about-image-inner">
              <img
                src="/adv-shobha.png"
                alt="Advocate Shobha H.K., Practicing Advocate"
                className="about-portrait"
                loading="lazy"
              />
            </div>

            <div className="about-profile-caption">
              <div className="about-profile-icon">
                <Scale size={39} strokeWidth={1.4} />
              </div>

              <div className="about-profile-details">
                <h3>Adv. Shobha H.K.</h3>
                <p>B.Com., LL.B.</p>
                <span>Practicing Advocate</span>
              </div>
            </div>
          </div>

          <div className="about-profile-shadow" />
        </motion.div>

        {/* About Information */}
        <div className="about-content">
          <motion.div className="about-eyebrow" {...reveal}>
            <span className="about-eyebrow-line" />
            <p>ABOUT NEEM LEGAL</p>
            <span className="about-eyebrow-line" />
          </motion.div>

          <motion.h2 className="about-heading" {...reveal}>
            A Trusted Legal Practice
            <br />
            Led by <em>Experience</em>
          </motion.h2>

          <motion.div className="about-heading-divider" {...reveal}>
            <span />
          </motion.div>

          <motion.p className="about-description" {...reveal}>
            NEEM LEGAL is a professional legal practice led by Adv. Shobha
            H.K., committed to providing practical, reliable and client
            focused legal solutions. With{" "}
            <strong>25 years of experience</strong> in legal practice, we
            offer personalized guidance and effective representation across
            a wide range of legal matters for individuals, families and
            businesses.
          </motion.p>

          {/* Professional Highlights */}
          <motion.div className="about-highlights" {...reveal}>
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="about-highlight" key={item.title}>
                  <div className="about-highlight-icon">
                    <Icon size={34} strokeWidth={1.5} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </motion.div>

          {/* About CTA */}
          <motion.div className="about-cta-wrapper" {...reveal}>
            <span className="about-cta-line" />

            <Link to="/about" className="about-cta">
              <span>Know More About Us</span>
              <ArrowRight size={19} strokeWidth={1.8} />
            </Link>

            <span className="about-cta-line" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
