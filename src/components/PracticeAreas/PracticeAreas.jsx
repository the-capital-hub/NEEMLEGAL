
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Gavel,
  House,
  UsersRound,
  FilePenLine,
  Scale,
  Building2,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./PracticeAreas.css";

const practiceAreas = [
  {
    id: "civil-criminal",
    icon: Gavel,
    title: "Civil & Criminal Law",
    description:
      "Civil and Criminal Litigation.",
  },
  {
    id: "property",
    icon: House,
    title: "Property Law",
    description:
      "Property Disputes, Sale Deed, Gift Deed and Partition Deeds.",
  },
  {
    id: "family",
    icon: UsersRound,
    title: "Family & Matrimonial Law",
    description:
      "Family Disputes, Divorce and Family Counselling.",
  },
  {
    id: "documentation",
    icon: FilePenLine,
    title: "Legal Documentation",
    description:
      "Drafting, Vetting of Legal Documents, General Power of Attorney (GPA) and Trust Deeds.",
  },
  {
    id: "legal-opinions",
    icon: Scale,
    title: "Legal Opinions & Consumer Law",
    description:
      "Property Document Verification, Legal Opinions, Consumer Disputes and Consumer Protection Cases.",
  },
  {
    id: "corporate-adr",
    icon: Building2,
    title: "Corporate & ADR Services",
    description:
      "Corporate Agreements, Incorporation of Companies and Other Legal Entities, Mediation and Conciliation.",
  },
];

const PracticeAreas = () => {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="practice-section" id="practice-areas">
      <div className="practice-overlay" />

      <div className="practice-container">
        {/* Section Heading */}
        <motion.div
          className="practice-header"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <div className="practice-eyebrow">
            <span />
            <p>AREAS OF PRACTICE & LEGAL SERVICES</p>
            <span />
          </div>

          <h2 className="practice-heading">
            Comprehensive Legal Solutions
            <br />
            <em>Under One Roof</em>
          </h2>

          <p className="practice-intro">
            A wide range of legal services for individuals, families,
            businesses and organisations, backed by{" "}
            <strong>25 years</strong> of professional experience.
          </p>

          <div className="practice-heading-divider">
            <span />
          </div>
        </motion.div>

        {/* Practice Area Cards */}
        <motion.div
          className="practice-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {practiceAreas.map((area) => {
            const Icon = area.icon;

            return (
              <motion.article
                className="practice-card"
                key={area.id}
                variants={cardVariants}
              >
                <div className="practice-icon-box">
                  <Icon size={43} strokeWidth={1.65} />
                </div>

                <div className="practice-card-divider" />

                <div className="practice-card-content">
                  <h3>{area.title}</h3>
                  <span className="practice-card-accent" />
                  <p>{area.description}</p>
                </div>

                <Link
                  to={`/practice-areas#${area.id}`}
                  className="practice-card-arrow"
                  aria-label={`Explore ${area.title}`}
                >
                  <ArrowRight size={19} strokeWidth={1.8} />
                </Link>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Explore All Button */}
        <motion.div
          className="practice-footer"
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="practice-footer-line" />

          <Link to="/practice-areas" className="practice-cta">
            <span>Explore All Legal Services</span>
            <ArrowRight size={20} />
          </Link>

          <span className="practice-footer-line" />
        </motion.div>
      </div>
    </section>
  );
};

export default PracticeAreas;
