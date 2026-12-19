
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Gavel,
  House,
  UsersRound,
  HeartHandshake,
  FileSearch,
  ShieldCheck,
  FilePenLine,
  FileCheck,
  ScrollText,
  KeyRound,
  Files,
  BriefcaseBusiness,
  Building2,
  Handshake,
  ArrowRight,
  ClipboardCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./PracticeAreas.css";

const practiceAreas = [
  {
    id: "civil-criminal-litigation",
    icon: Gavel,
    title: "Civil & Criminal Litigation",
    description:
      "Legal assistance in civil and criminal litigation, including property disputes, recovery matters, injunctions, criminal complaints, bail matters and related proceedings.",
  },
  {
    id: "property-law",
    icon: House,
    title: "Property Law & Disputes",
    description:
      "Assistance with residential and commercial property disputes, ownership issues, possession matters, partition disputes and property related legal documentation.",
  },
  {
    id: "family-disputes",
    icon: UsersRound,
    title: "Family Disputes & Counselling",
    description:
      "Legal guidance in family disputes, maintenance matters, custody and guardianship, inheritance, succession and family settlements.",
  },
  {
    id: "divorce-matrimonial",
    icon: HeartHandshake,
    title: "Divorce & Matrimonial Matters",
    description:
      "Legal assistance in divorce related matters, matrimonial disputes, maintenance proceedings and other family law matters.",
  },
  {
    id: "property-verification",
    icon: FileSearch,
    title: "Property Verification & Legal Opinions",
    description:
      "Examination of sale deeds, parent documents, title records, Khata, RTC, Encumbrance Certificates and other supporting property documents, with legal observations.",
  },
  {
    id: "consumer-disputes",
    icon: ShieldCheck,
    title: "Consumer Disputes & Protection",
    description:
      "Assistance with consumer disputes, grievances, deficiency in services, unfair practices and consumer protection related cases.",
  },
  {
    id: "legal-document-drafting",
    icon: FilePenLine,
    title: "Drafting & Vetting of Legal Documents",
    description:
      "Drafting and review of legal documents, agreements, affidavits, declarations, undertakings, legal notices, replies and other legal instruments.",
  },
  {
    id: "sale-deed-registration",
    icon: FileCheck,
    title: "Sale Deed Registration",
    description:
      "Assistance with sale deed preparation, document scrutiny and registration related requirements, subject to applicable procedures.",
  },
  {
    id: "gift-trust-deed",
    icon: ScrollText,
    title: "Gift & Trust Deed Registration",
    description:
      "Drafting and document assistance for gift deeds and trust deeds, including review of supporting documents and registration related requirements.",
  },
  {
    id: "general-power-of-attorney",
    icon: KeyRound,
    title: "General Power of Attorney",
    description:
      "Drafting and review of General Power of Attorney documents and related legal documentation, based on the parties' requirements.",
  },
  {
    id: "partition-property-agreements",
    icon: Files,
    title: "Partition Deeds & Property Agreements",
    description:
      "Drafting and review of partition deeds, property agreements, family settlements, release deeds and related property documents.",
  },
  {
    id: "corporate-agreements",
    icon: BriefcaseBusiness,
    title: "Corporate Agreements & Documentation",
    description:
      "Drafting and vetting of corporate agreements, commercial contracts, vendor agreements, service agreements, MoUs and other business documents.",
  },
  {
    id: "company-incorporation",
    icon: Building2,
    title: "Company & Entity Incorporation",
    description:
      "Legal documentation assistance relating to incorporation of companies and other legal entities, subject to applicable requirements.",
  },
  {
    id: "mediation-conciliation",
    icon: Handshake,
    title: "Mediation & Conciliation Services",
    description:
      "Assistance in mediation, conciliation and legal counselling to help parties understand possible approaches to resolving disputes.",
  },
];

const PracticeAreas = () => {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.055,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.4,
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
            Professional legal services covering civil and criminal
            litigation, property matters, family disputes, legal
            documentation, corporate matters, mediation,
            conciliation and legal counselling.
          </p>
        </motion.header>

        {/* SERVICE CARDS */}

        <motion.div
          className="practice-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.04 }}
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
                    <Icon size={29} strokeWidth={1.7} />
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
          <ClipboardCheck
            size={34}
            strokeWidth={1.6}
            aria-hidden="true"
          />

          <p>
            <strong>Legal Consultation & Counselling:</strong>{" "}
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
