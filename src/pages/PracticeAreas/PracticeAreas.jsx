
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Scale,
  House,
  Users,
  HeartHandshake,
  FileText,
  ShieldCheck,
  Building2,
  Handshake,
  Gavel,
  MessageCircle,
  ClipboardList,
  BookOpen,
  ArrowRight,
  Phone,
  CalendarDays,
  UserRound,
  BriefcaseBusiness,
  Landmark,
  Check,
  FileSearch,
  ScrollText,
  KeyRound,
  FileCheck,
  Files,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./PracticeAreas.css";

const services = [
  {
    number: "01",
    icon: Scale,
    title: "Civil & Criminal Litigation",
    description:
      "Professional legal assistance in civil disputes, criminal matters and related court proceedings.",
    items: [
      "Civil disputes and litigation",
      "Criminal complaints and proceedings",
      "Recovery, injunction and declaration matters",
      "Bail and anticipatory bail matters",
    ],
  },
  {
    number: "02",
    icon: House,
    title: "Property Law & Disputes",
    description:
      "Guidance on property ownership, possession, transactions and disputes.",
    items: [
      "Property ownership and possession disputes",
      "Partition and separate possession matters",
      "Sale and purchase related disputes",
      "Property agreements and documentation",
    ],
  },
  {
    number: "03",
    icon: Users,
    title: "Family Disputes & Counselling",
    description:
      "Professional guidance for family related concerns and disputes with a practical approach.",
    items: [
      "Family disputes and legal guidance",
      "Family settlements and inheritance matters",
      "Maintenance related matters",
      "Family related legal notices",
    ],
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Divorce & Matrimonial Matters",
    description:
      "Legal assistance in matrimonial matters, subject to the circumstances and applicable law.",
    items: [
      "Divorce proceedings",
      "Matrimonial disputes",
      "Maintenance proceedings",
      "Child custody and guardianship matters",
    ],
  },
  {
    number: "05",
    icon: FileSearch,
    title: "Property Verification & Legal Opinions",
    description:
      "Document focused property examination to help identify ownership concerns and potential legal issues.",
    items: [
      "Property title verification",
      "Sale deed and parent document scrutiny",
      "Encumbrance and Khata verification",
      "Legal scrutiny and document based opinions",
    ],
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Consumer Disputes & Protection",
    description:
      "Assistance with consumer grievances, service related concerns and applicable legal remedies.",
    items: [
      "Consumer disputes and grievances",
      "Deficiency in services matters",
      "Consumer related legal notices",
      "Guidance on applicable consumer remedies",
    ],
  },
  {
    number: "07",
    icon: FileText,
    title: "Drafting & Vetting of Legal Documents",
    description:
      "Careful drafting, reviewing and vetting of legal documents according to the matter and applicable requirements.",
    items: [
      "Agreements and contracts",
      "Affidavits, declarations and undertakings",
      "Legal notices and replies",
      "Power of Attorney and other legal documents",
    ],
  },
  {
    number: "08",
    icon: ScrollText,
    title: "Sale Deed Registration",
    description:
      "Assistance with sale deed preparation, document scrutiny and related registration requirements.",
    items: [
      "Sale deed drafting and review",
      "Previous title document examination",
      "Supporting property document scrutiny",
      "Registration process guidance",
    ],
  },
  {
    number: "09",
    icon: FileCheck,
    title: "Gift & Trust Deed Registration",
    description:
      "Documentation and registration related assistance for gift deeds and trust deeds.",
    items: [
      "Gift deed drafting and review",
      "Trust deed drafting assistance",
      "Supporting document verification",
      "Registration process guidance",
    ],
  },
  {
    number: "10",
    icon: KeyRound,
    title: "General Power of Attorney",
    description:
      "Assistance with preparation and review of General Power of Attorney documents.",
    items: [
      "General Power of Attorney drafting",
      "Special Power of Attorney documentation",
      "Review of authority and clauses",
      "Execution and registration guidance",
    ],
  },
  {
    number: "11",
    icon: Files,
    title: "Partition Deeds & Property Agreements",
    description:
      "Legal documentation assistance for partition, transfer and other property related arrangements.",
    items: [
      "Partition deed drafting and review",
      "Family property settlement documents",
      "Release and settlement deeds",
      "Property agreements and related documents",
    ],
  },
  {
    number: "12",
    icon: BriefcaseBusiness,
    title: "Corporate Agreements & Documentation",
    description:
      "Drafting and review assistance for business agreements and commercial legal documentation.",
    items: [
      "Corporate and commercial agreements",
      "Vendor and service agreements",
      "Employment related documentation",
      "Non Disclosure Agreements and MoUs",
    ],
  },
  {
    number: "13",
    icon: Building2,
    title: "Company & Entity Incorporation",
    description:
      "Documentation and legal assistance relating to company and other business entity incorporation.",
    items: [
      "Company incorporation documentation",
      "Business entity related paperwork",
      "Partnership documentation",
      "Legal documentation guidance",
    ],
  },
  {
    number: "14",
    icon: Handshake,
    title: "Mediation & Conciliation Services",
    description:
      "Guidance on alternative dispute resolution methods where appropriate and mutually suitable.",
    items: [
      "Mediation related assistance",
      "Conciliation related assistance",
      "Dispute resolution guidance",
      "Settlement discussion support",
    ],
  },
];

const approachSteps = [
  {
    icon: MessageCircle,
    title: "Understanding Your Concern",
    description:
      "We take time to understand your matter and the circumstances involved.",
  },
  {
    icon: ClipboardList,
    title: "Reviewing the Details",
    description:
      "Relevant documents and applicable legal aspects are carefully considered.",
  },
  {
    icon: BookOpen,
    title: "Explaining Your Options",
    description:
      "We provide clear information about available legal options and considerations.",
  },
  {
    icon: Handshake,
    title: "Professional Assistance",
    description:
      "Guidance and support through appropriate legal and procedural steps.",
  },
];

const clientTypes = [
  {
    icon: UserRound,
    title: "Individuals",
    description:
      "Personal legal matters, consumer concerns and individual documentation.",
  },
  {
    icon: Users,
    title: "Families",
    description:
      "Family disputes, matrimonial matters and property related concerns.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Businesses",
    description:
      "Corporate agreements, company documentation and commercial matters.",
  },
  {
    icon: Landmark,
    title: "Property Owners",
    description:
      "Property transactions, ownership concerns and document verification.",
  },
];

const PracticeAreas = () => {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    whileInView: reduceMotion ? {} : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
  };

  return (
    <main className="neem-practice-page">

      {/* HERO SECTION */}

      <section className="pa-hero">
        <div className="pa-hero-bg" />
        <div className="pa-hero-overlay" />

        <div className="pa-container pa-hero-inner">
          <motion.div
            className="pa-hero-content"
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="pa-eyebrow">
              <i />
              OUR LEGAL EXPERTISE
            </span>

            <h1>
              Areas of Legal
              <em>Practice</em>
            </h1>

            <p>
              Thoughtful legal guidance and professional assistance
              across a wide range of legal matters.
            </p>

            <div className="pa-hero-actions">
              <Link to="/contact" className="pa-gold-button">
                Discuss Your Matter
                <ArrowRight size={17} />
              </Link>

              <span className="pa-location">
                <Landmark size={17} />
                Bengaluru, Karnataka
              </span>
            </div>
          </motion.div>

          <div className="pa-hero-decoration" aria-hidden="true">
            <Scale size={110} strokeWidth={0.8} />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="pa-introduction">
        <div className="pa-container pa-introduction-inner">
          <motion.div
            className="pa-introduction-title"
            {...fadeUp}
          >
            <span className="pa-label">OUR SERVICES</span>

            <h2>
              Professional Guidance
              <br />
              For Every <em>Legal Concern</em>
            </h2>
          </motion.div>

          <motion.p {...fadeUp}>
            Legal matters require careful consideration and a clear
            understanding of the circumstances. NEEM LEGAL offers
            professional assistance across civil and criminal
            litigation, property matters, family disputes, legal
            documentation, corporate matters, mediation,
            conciliation and legal counselling.
          </motion.p>
        </div>
      </section>

      {/* PRACTICE AREA CARDS */}

      <section className="pa-services">
        <div className="pa-container">

          <motion.div
            className="pa-section-heading"
            {...fadeUp}
          >
            <div className="pa-heading-ornament">
              <span />
              <Scale size={28} />
              <span />
            </div>

            <h2>Our Areas of Practice</h2>

            <p>
              Explore the legal services and areas of professional
              assistance offered by NEEM LEGAL.
            </p>
          </motion.div>

          <div className="pa-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="pa-service-card"
                  key={service.number}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 22 }
                  }
                  whileInView={
                    reduceMotion ? {} : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.45,
                    delay: reduceMotion ? 0 : (index % 4) * 0.07,
                  }}
                >
                  <div className="pa-card-header">
                    <div className="pa-card-icon">
                      <Icon size={27} strokeWidth={1.6} />
                    </div>

                    <span className="pa-card-number">
                      {service.number}
                    </span>
                  </div>

                  <h3>{service.title}</h3>

                  <p className="pa-card-description">
                    {service.description}
                  </p>

                  <ul className="pa-card-list">
                    {service.items.map((item) => (
                      <li key={item}>
                        <span className="pa-check">
                          <Check size={11} strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact" className="pa-card-link">
                    Make an Enquiry
                    <ArrowRight size={16} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}

      <section className="pa-approach">
        <div className="pa-container pa-approach-inner">

          <motion.div
            className="pa-approach-image"
            initial={reduceMotion ? false : { opacity: 0, x: -25 }}
            whileInView={reduceMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/images/office-interior-3.png"
              alt="NEEM LEGAL office interior"
              loading="lazy"
            />

            <div className="pa-image-label">
              <span>NEEM LEGAL</span>
              <p>Our Professional Office</p>
            </div>
          </motion.div>

          <div className="pa-approach-main">
            <motion.div {...fadeUp}>
              <span className="pa-approach-label">
                <i />
                OUR APPROACH
              </span>

              <h2>
                A Thoughtful Approach
                <br />
                To <em>Legal Matters</em>
              </h2>

              <p className="pa-approach-description">
                We take a considered and responsible approach to legal
                assistance, ensuring clarity, proper documentation
                and practical guidance.
              </p>
            </motion.div>
          </div>

          <div className="pa-approach-steps">
            {approachSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  className="pa-approach-step"
                  key={step.title}
                  initial={
                    reduceMotion ? false : { opacity: 0, x: 18 }
                  }
                  whileInView={
                    reduceMotion ? {} : { opacity: 1, x: 0 }
                  }
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                >
                  <div className="pa-approach-step-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLIENT TYPES */}

      <section className="pa-clients">
        <div className="pa-container">

          <motion.div
            className="pa-section-heading pa-client-heading"
            {...fadeUp}
          >
            <h2>Who We Work With</h2>

            <p>
              Legal assistance for individuals, families and businesses.
            </p>
          </motion.div>

          <div className="pa-client-grid">
            {clientTypes.map((client, index) => {
              const Icon = client.icon;

              return (
                <motion.article
                  className="pa-client-card"
                  key={client.title}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 18 }
                  }
                  whileInView={
                    reduceMotion ? {} : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : index * 0.07,
                  }}
                >
                  <Icon size={37} strokeWidth={1.5} />
                  <h3>{client.title}</h3>
                  <p>{client.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONSULTATION CTA */}

      <section className="pa-consultation">
        <div className="pa-consultation-bg" />
        <div className="pa-consultation-overlay" />

        <div className="pa-container pa-consultation-inner">
          <motion.div
            className="pa-consultation-copy"
            {...fadeUp}
          >
            <span className="pa-consultation-label">
              LET'S DISCUSS YOUR MATTER
            </span>

            <h2>
              Looking for Professional
              <em>Legal Guidance?</em>
            </h2>

            <p>
              Connect with NEEM LEGAL to discuss your concerns
              and explore the appropriate next steps.
            </p>

            <div className="pa-consultation-actions">
              <Link to="/contact" className="pa-gold-button">
                <CalendarDays size={17} />
                Request a Consultation
                <ArrowRight size={17} />
              </Link>

              <a href="tel:9886112141" className="pa-call-link">
                <Phone size={17} />
                Call 9886112141
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default PracticeAreas;
