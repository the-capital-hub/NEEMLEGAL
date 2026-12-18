
import React from "react";
import { motion } from "framer-motion";
import {
  Scale,
  Home,
  Users,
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
} from "lucide-react";
import { Link } from "react-router-dom";
import "./PracticeAreas.css";

const services = [
  {
    number: "01",
    icon: Scale,
    title: "Civil & Criminal Litigation",
    description:
      "Legal assistance in civil disputes, criminal matters and related proceedings.",
    items: [
      "Civil litigation and disputes",
      "Criminal litigation matters",
      "Legal representation",
    ],
  },
  {
    number: "02",
    icon: Home,
    title: "Property Law & Disputes",
    description:
      "Guidance on property transactions, ownership concerns and property disputes.",
    items: [
      "Property disputes and partition",
      "Document verification",
      "Sale and gift deed registration",
    ],
  },
  {
    number: "03",
    icon: Users,
    title: "Family & Matrimonial Law",
    description:
      "Professional guidance for family concerns and matrimonial matters.",
    items: [
      "Divorce and matrimonial matters",
      "Family disputes",
      "Family counselling",
    ],
  },
  {
    number: "04",
    icon: FileText,
    title: "Legal Drafting & Documentation",
    description:
      "Drafting, reviewing and vetting legal documents with attention to detail.",
    items: [
      "Legal drafting and vetting",
      "General Power of Attorney",
      "Trust and partition deeds",
    ],
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Consumer Law & Legal Opinions",
    description:
      "Assistance with consumer protection matters, property verification and legal opinions.",
    items: [
      "Consumer disputes and cases",
      "Property document verification",
      "Legal opinions and consultation",
    ],
  },
  {
    number: "06",
    icon: Building2,
    title: "Corporate & Business Law",
    description:
      "Legal assistance for businesses, companies and other legal entities.",
    items: [
      "Corporate agreements",
      "Company incorporation",
      "Business legal documentation",
    ],
  },
  {
    number: "07",
    icon: Handshake,
    title: "Mediation & Conciliation",
    description:
      "Assistance with appropriate alternative dispute resolution processes.",
    items: [
      "Mediation services",
      "Conciliation services",
      "Dispute resolution guidance",
    ],
  },
  {
    number: "08",
    icon: Gavel,
    title: "Deeds & Property Registration",
    description:
      "Documentation and registration assistance for important legal instruments.",
    items: [
      "Sale and gift deed registration",
      "Trust deed registration",
      "Partition deeds and agreements",
    ],
  },
];

const approachSteps = [
  {
    icon: MessageCircle,
    title: "Understanding Your Concern",
    description: "We take time to understand your matter.",
  },
  {
    icon: ClipboardList,
    title: "Reviewing the Details",
    description: "Relevant documents and legal aspects are considered.",
  },
  {
    icon: BookOpen,
    title: "Explaining Your Options",
    description: "We provide clear information about available options.",
  },
  {
    icon: Handshake,
    title: "Professional Assistance",
    description: "Guidance and support through the appropriate steps.",
  },
];

const clientTypes = [
  {
    icon: UserRound,
    title: "Individuals",
    description: "Personal legal matters and individual concerns.",
  },
  {
    icon: Users,
    title: "Families",
    description: "Family, matrimonial and property related matters.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Businesses",
    description: "Corporate agreements and business legal matters.",
  },
  {
    icon: Landmark,
    title: "Property Owners",
    description: "Property transactions and ownership concerns.",
  },
];

const PracticeAreas = () => {
  return (
    <main className="neem-practice-page">

      {/* HERO SECTION */}
      <section className="pa-hero">
        <div className="pa-hero-bg" />
        <div className="pa-hero-overlay" />

        <div className="pa-container pa-hero-inner">
          <motion.div
            className="pa-hero-content"
            initial={{ opacity: 0, y: 25 }}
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
          <div className="pa-introduction-title">
            <span className="pa-label">OUR SERVICES</span>
            <h2>
              Professional Guidance
              <br />
              For Every <em>Legal Concern</em>
            </h2>
          </div>

          <p>
            Legal matters require careful consideration and a clear
            understanding of the circumstances. NEEM LEGAL offers
            professional assistance across different areas of law,
            with an emphasis on practical guidance and responsible service.
          </p>
        </div>
      </section>

      {/* PRACTICE AREA CARDS */}
      <section className="pa-services">
        <div className="pa-container">
          <div className="pa-section-heading">
            <div className="pa-heading-ornament">
              <span />
              <Scale size={28} />
              <span />
            </div>

            <h2>Our Areas of Practice</h2>

            <p>
              Explore the legal services and areas of professional
              assistance we offer.
            </p>
          </div>

          <div className="pa-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="pa-service-card"
                  key={service.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: (index % 4) * 0.07,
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
                        {item}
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
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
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
          </div>

          <div className="pa-approach-steps">
            {approachSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  className="pa-approach-step"
                  key={step.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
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
          <div className="pa-section-heading pa-client-heading">
            <h2>Who We Work With</h2>
            <p>
              Legal assistance for individuals, families and businesses.
            </p>
          </div>

          <div className="pa-client-grid">
            {clientTypes.map((client, index) => {
              const Icon = client.icon;

              return (
                <motion.article
                  className="pa-client-card"
                  key={client.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.07,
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
          <div className="pa-consultation-copy">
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
          </div>
        </div>
      </section>

    </main>
  );
};

export default PracticeAreas;
