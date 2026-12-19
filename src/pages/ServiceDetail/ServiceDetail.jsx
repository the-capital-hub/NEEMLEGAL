
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Scale,
  ShieldCheck,
  Users,
  Gavel,
  BriefcaseBusiness,
  FileText,
  Landmark,
  UserRound,
  BadgeCheck,
  ChevronRight,
  Phone,
  Search,
  ClipboardCheck,
  MessageCircle,
} from "lucide-react";
import "./ServiceDetail.css";

const services = [
  {
    icon: Scale,
    number: "01",
    title: "Civil Disputes",
    description:
      "Assistance with property disputes, recovery matters, injunctions, declarations, partition and contractual disputes.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Criminal Defence Assistance",
    description:
      "Legal assistance relating to criminal complaints, defence proceedings and case specific representation.",
  },
  {
    icon: FileText,
    number: "03",
    title: "Bail & Anticipatory Bail",
    description:
      "Preparation and assistance with regular bail and anticipatory bail applications, subject to applicable law.",
  },
  {
    icon: BriefcaseBusiness,
    number: "04",
    title: "Cheating & Fraud Matters",
    description:
      "Legal assistance in matters involving allegations of cheating, financial disputes and property related fraud.",
  },
  {
    icon: Users,
    number: "05",
    title: "Family Related Proceedings",
    description:
      "Assistance with family related complaints, personal disputes and connected legal proceedings.",
  },
  {
    icon: Landmark,
    number: "06",
    title: "Trial & Appellate Matters",
    description:
      "Legal assistance in trial proceedings, appeals, revisions and other related court matters.",
  },
];

const processSteps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Initial Consultation",
    description:
      "Understand your concerns, background and the legal issue involved.",
  },
  {
    number: "02",
    icon: Search,
    title: "Case Assessment",
    description:
      "Review relevant facts, documents and the applicable legal position.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Legal Preparation",
    description:
      "Identify suitable legal steps and prepare the required documentation.",
  },
  {
    number: "04",
    icon: Scale,
    title: "Legal Assistance",
    description:
      "Provide assistance through the relevant legal process and proceedings.",
  },
];

const trustPoints = [
  {
    icon: BadgeCheck,
    title: "25+ Years",
    subtitle: "Professional Experience",
  },
  {
    icon: Scale,
    title: "Case Focused",
    subtitle: "Legal Assessment",
  },
  {
    icon: Users,
    title: "Client Centric",
    subtitle: "Professional Approach",
  },
  {
    icon: ShieldCheck,
    title: "Ethical Practice",
    subtitle: "Responsible Guidance",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const ServiceDetail = () => {
  return (
    <main className="sd-page">
      {/* Hero */}
      <section className="sd-hero">
        <div className="sd-hero-image" />
        <div className="sd-hero-shade" />

        <div className="sd-container sd-hero-inner">
          <motion.div
            className="sd-hero-content"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <nav className="sd-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} />
              <Link to="/practice-areas">Practice Areas</Link>
              <ChevronRight size={14} />
              <span>Civil & Criminal Litigation</span>
            </nav>

            <div className="sd-overline">
              <span />
              LEGAL SERVICES
            </div>

            <h1>
              Civil & Criminal
              <em> Litigation</em>
            </h1>

            <div className="sd-title-rule">
              <span />
            </div>

            <p className="sd-hero-description">
              Thoughtful legal assistance for civil and criminal matters,
              guided by careful case assessment, preparation and a
              client focused approach.
            </p>

            <div className="sd-hero-actions">
              <Link to="/consultation" className="sd-button sd-button-gold">
                Book a Consultation
                <ArrowUpRight size={19} />
              </Link>

              <a href="tel:+919886112141" className="sd-hero-phone">
                <span className="sd-phone-icon">
                  <Phone size={17} />
                </span>
                <span>
                  <small>Speak with our office</small>
                  <strong>+91 98861 12141</strong>
                </span>
              </a>
            </div>
          </motion.div>

          <div className="sd-hero-caption">
            <Scale size={17} />
            <span>Advocates & Legal Consultants · Bengaluru</span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="sd-overview">
        <div className="sd-container sd-overview-grid">
          <motion.div
            className="sd-overview-visual"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="sd-overview-image-frame">
              <img
                src="/images/services/civil-criminal-overview.webp"
                alt="Legal gavel and scales of justice"
              />
            </div>

            <div className="sd-image-note">
              <span className="sd-image-note-icon">
                <Scale size={21} />
              </span>
              <span>
                <strong>Justice Through Preparation</strong>
                <small>Careful legal assessment</small>
              </span>
            </div>

            <span className="sd-image-decoration" />
          </motion.div>

          <motion.div
            className="sd-overview-copy"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <div className="sd-section-kicker">
              <span />
              SERVICE OVERVIEW
            </div>

            <h2>
              Legal Support Built Around
              <span> Your Case.</span>
            </h2>

            <p>
              NEEM LEGAL provides legal assistance in a range of civil and
              criminal matters in Bengaluru and across Karnataka. Every
              matter requires an understanding of its facts, documents,
              applicable law and the legal objectives involved.
            </p>

            <p>
              Our approach focuses on clear communication, careful
              preparation and practical legal guidance throughout the
              relevant stages of a matter.
            </p>

            <div className="sd-overview-points">
              <div>
                <span><ShieldCheck size={19} /></span>
                <p>Careful review of case facts and documents</p>
              </div>
              <div>
                <span><Scale size={19} /></span>
                <p>Legal strategy based on individual circumstances</p>
              </div>
              <div>
                <span><Users size={19} /></span>
                <p>Clear communication and professional guidance</p>
              </div>
            </div>

            <Link to="/consultation" className="sd-text-link">
              Discuss Your Legal Matter
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="sd-services">
        <div className="sd-container">
          <motion.div
            className="sd-section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="sd-section-kicker">
              <span />
              AREAS OF ASSISTANCE
            </div>

            <h2>Our Litigation Services</h2>

            <p>
              Legal assistance across a range of civil and criminal matters,
              depending on the facts, jurisdiction and requirements of each case.
            </p>
          </motion.div>

          <div className="sd-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="sd-service-card"
                  key={service.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                  }}
                >
                  <div className="sd-card-top">
                    <div className="sd-card-icon">
                      <Icon size={25} strokeWidth={1.55} />
                    </div>
                    <span className="sd-card-number">
                      {service.number}
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="sd-card-bottom">
                    <span>LEGAL ASSISTANCE</span>
                    <ArrowUpRight size={18} />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="sd-approach">
        <div className="sd-container">
          <div className="sd-approach-heading">
            <div>
              <div className="sd-section-kicker sd-kicker-light">
                <span />
                OUR APPROACH
              </div>
              <h2>A Considered Approach to Every Matter</h2>
            </div>
            <p>
              Understanding the matter carefully helps identify the relevant
              legal steps and documentation required.
            </p>
          </div>

          <div className="sd-process-grid">
            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  className="sd-process-card"
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <div className="sd-process-top">
                    <span>{step.number}</span>
                    <Icon size={25} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="sd-trust">
        <div className="sd-container sd-trust-grid">
          <div className="sd-trust-heading">
            <span>THE NEEM LEGAL</span>
            <h2>Commitment</h2>
            <div />
          </div>

          {trustPoints.map((point) => {
            const Icon = point.icon;

            return (
              <div className="sd-trust-item" key={point.title}>
                <Icon size={32} strokeWidth={1.5} />
                <strong>{point.title}</strong>
                <span>{point.subtitle}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="sd-cta">
        <div className="sd-cta-image" />

        <div className="sd-container sd-cta-inner">
          <motion.div
            className="sd-cta-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="sd-section-kicker">
              <span />
              START A CONVERSATION
            </div>

            <h2>
              Need Legal Assistance
              <br />
              With Your Matter?
            </h2>

            <p>
              Discuss your concerns with Adv. Shobha H.K. and understand
              the legal options relevant to your circumstances.
            </p>

            <Link to="/consultation" className="sd-button sd-button-gold">
              <CalendarDays size={18} />
              Book a Consultation
              <ArrowRight size={18} />
            </Link>

            <span className="sd-cta-contact">
              Prefer to call?{" "}
              <a href="tel:+919886112141">+91 98861 12141</a>
            </span>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="sd-disclaimer">
        <div className="sd-container">
          <p>
            <strong>Disclaimer:</strong> The information on this website is
            for general informational purposes only and does not constitute
            legal advice or create an advocate client relationship. The
            availability and nature of legal assistance depend on the facts,
            applicable law, jurisdiction and professional engagement.
          </p>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetail;
