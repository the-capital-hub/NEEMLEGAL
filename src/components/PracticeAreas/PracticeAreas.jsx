
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Gavel,
  ShieldCheck,
  House,
  FileSearch,
  ClipboardCheck,
  FilePenLine,
  Mail,
  UsersRound,
  Landmark,
  BriefcaseBusiness,
  ArrowRight,
  ClipboardCheck as ConsultationIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./PracticeAreas.css";

const practiceAreas = [
  {
    id: "civil-law",
    icon: Gavel,
    title: "Civil Law & Litigation",
    description:
      "Property disputes, recovery matters, injunctions, declaration suits, specific performance, partition, separate possession, possession disputes and contractual disputes.",
  },
  {
    id: "criminal-law",
    icon: ShieldCheck,
    title: "Criminal Law",
    description:
      "Criminal complaints, bail matters, anticipatory bail, regular bail, criminal proceedings, criminal defence assistance, legal notices, responses and litigation support.",
  },
  {
    id: "property-real-estate",
    icon: House,
    title: "Property & Real Estate Law",
    description:
      "Residential and commercial property matters, property disputes, sale and purchase documentation, partition, possession matters, development documents and joint development agreements.",
  },
  {
    id: "title-verification",
    icon: FileSearch,
    title: "Property Title Verification",
    description:
      "Current and previous sale deeds, parent documents, gift deeds, partition deeds, release deeds, wills, Khata, mutation records, RTC, Encumbrance Certificates, conversion orders, approved layouts and supporting property records.",
  },
  {
    id: "legal-scrutiny",
    icon: ClipboardCheck,
    title: "Legal Scrutiny & Due Diligence",
    description:
      "Collection and examination of documents, title continuity, ownership checks, encumbrance review, revenue and municipal records, identification of document gaps and preparation of legal observations or opinions.",
  },
  {
    id: "legal-drafting",
    icon: FilePenLine,
    title: "Legal Document Drafting",
    description:
      "Sale deeds, agreements to sell, gift deeds, partition deeds, release deeds, settlement deeds, rectification deeds, MoUs, Power of Attorney, lease and rent agreements, affidavits and representations.",
  },
  {
    id: "legal-notices",
    icon: Mail,
    title: "Legal Notices & Replies",
    description:
      "Notices concerning property disputes, recovery of money, breach of contract, non-payment of dues, tenancy disputes, possession disputes, sale agreements, family disputes and consumer grievances.",
  },
  {
    id: "family-law",
    icon: UsersRound,
    title: "Family Law Matters",
    description:
      "Divorce related matters, maintenance proceedings, custody and guardianship, domestic disputes, partition among family members, succession, inheritance, family settlements and related legal notices.",
  },
  {
    id: "high-court",
    icon: Landmark,
    title: "High Court Matters",
    description:
      "Legal consultation, drafting and preparation of legal documents, writ related matters, civil and criminal proceedings, appeals, revisions, legal research and litigation support.",
  },
  {
    id: "corporate-commercial",
    icon: BriefcaseBusiness,
    title: "Corporate & Commercial Law",
    description:
      "Agreement drafting and review, contract review, vendor and service agreements, employment documentation, NDAs, MoUs, partnership documents, commercial disputes and contractual risk identification.",
  },
];

const PracticeAreas = () => {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.07,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.45,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="practice-section" id="practice-areas">
      <div className="practice-overlay" aria-hidden="true" />

      <div className="practice-container">

        {/* HEADER */}

        <motion.header
          className="practice-header"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="practice-brand">
            <span />
            <strong>⚖ NEEM LEGAL</strong>
            <span />
          </div>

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

          <div className="practice-heading-divider">
            <span />
          </div>

          <p className="practice-intro">
            Professional legal assistance across civil, criminal,
            property, family, documentation and commercial matters,
            with a focus on careful document examination and
            practical legal guidance.
          </p>
        </motion.header>

        {/* SERVICE CARDS */}

        <motion.div
          className="practice-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {practiceAreas.map((area) => {
            const Icon = area.icon;

            return (
              <motion.article
                className="practice-card"
                key={area.id}
                variants={cardVariants}
              >
                <div className="practice-card-top">
                  <div
                    className="practice-icon-box"
                    aria-hidden="true"
                  >
                    <Icon size={31} strokeWidth={1.7} />
                  </div>

                  <h3>{area.title}</h3>
                </div>

                <span
                  className="practice-card-accent"
                  aria-hidden="true"
                />

                <p className="practice-description">
                  {area.description}
                </p>

                <Link
                  to={`/practice-areas#${area.id}`}
                  className="practice-card-link"
                  aria-label={`Explore ${area.title}`}
                >
                  Explore Service
                  <ArrowRight size={17} />
                </Link>

                <span
                  className="practice-card-corner"
                  aria-hidden="true"
                />
              </motion.article>
            );
          })}
        </motion.div>

        {/* CONSULTATION NOTE */}

        <motion.div
          className="practice-consultation-note"
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <ConsultationIcon
            size={34}
            strokeWidth={1.6}
            aria-hidden="true"
          />

          <p>
            <strong>Legal Consultation:</strong>{" "}
            Initial discussion, relevant document review,
            legal analysis and guidance on available legal
            options and procedural considerations.
          </p>
        </motion.div>

        {/* FOOTER CTA */}

        <motion.div
          className="practice-footer"
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="practice-footer-line" />

          <Link to="/practice-areas" className="practice-cta">
            Explore All Legal Services
            <ArrowRight size={20} />
          </Link>

          <span className="practice-footer-line" />
        </motion.div>

      </div>
    </section>
  );
};

export default PracticeAreas;
