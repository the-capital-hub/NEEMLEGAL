
import React from "react";
import { motion } from "framer-motion";
import {
  Scale,
  Award,
  MapPin,
  Home,
  Users,
  FileText,
  ShieldCheck,
  Building2,
  Handshake,
  CalendarDays,
  Phone,
  ArrowRight,
  Check,
  Gavel,
  BriefcaseBusiness,
  FileCheck2,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Attorneys.css";

const practiceAreas = [
  {
    icon: Scale,
    title: "Civil & Criminal Litigation",
    description: "Legal representation and guidance in civil and criminal matters.",
  },
  {
    icon: Home,
    title: "Property Law & Disputes",
    description: "Property disputes, ownership matters and partition proceedings.",
  },
  {
    icon: Users,
    title: "Family & Matrimonial Law",
    description: "Family disputes, divorce and matrimonial matters.",
  },
  {
    icon: FileText,
    title: "Legal Drafting & Documentation",
    description: "Drafting, reviewing and vetting legal documents.",
  },
  {
    icon: ShieldCheck,
    title: "Consumer Law",
    description: "Consumer disputes and consumer protection matters.",
  },
  {
    icon: Building2,
    title: "Corporate Legal Services",
    description: "Corporate agreements and incorporation of legal entities.",
  },
  {
    icon: Handshake,
    title: "Mediation & Conciliation",
    description: "Professional assistance with dispute resolution processes.",
  },
  {
    icon: FileCheck2,
    title: "Deeds & Registrations",
    description: "Sale deeds, gift deeds, trust deeds, GPA and property agreements.",
  },
];

const credentials = [
  {
    icon: Award,
    title: "25 Years",
    subtitle: "Professional Experience",
  },
  {
    icon: Scale,
    title: "B.Com., LL.B.",
    subtitle: "Professional Qualification",
  },
  {
    icon: MapPin,
    title: "Bengaluru",
    subtitle: "Karnataka, India",
  },
];

const Attorneys = () => {
  return (
    <main className="neem-attorneys">

      {/* HERO */}
      <section className="attorney-hero">
        <div className="attorney-hero-bg" />
        <div className="attorney-hero-overlay" />

        <div className="attorney-container attorney-hero-inner">
          <motion.div
            className="attorney-hero-copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="attorney-eyebrow">
              <i />
              MEET YOUR ADVOCATE
            </span>

            <h1>
              Experience.
              <em>Integrity. Advocacy.</em>
            </h1>

            <p>
              Dedicated legal guidance built on professional
              experience, careful consideration and a commitment
              to responsible client service.
            </p>

            <div className="attorney-hero-actions">
              <Link to="/contact" className="attorney-gold-button">
                <CalendarDays size={17} />
                Book a Consultation
                <ArrowRight size={17} />
              </Link>

              <span className="attorney-hero-note">
                <Scale size={17} />
                NEEM LEGAL · Bengaluru
              </span>
            </div>
          </motion.div>

          <div className="attorney-hero-emblem" aria-hidden="true">
            <div className="attorney-emblem-circle">
              <Scale size={92} strokeWidth={0.8} />
            </div>
            <span>JUSTICE · INTEGRITY · SERVICE</span>
          </div>
        </div>
      </section>

      {/* PROFILE */}
      <section className="attorney-profile">
        <div className="attorney-container">

          <div className="attorney-profile-heading">
            <span className="attorney-kicker">THE LEAD ADVOCATE</span>
            <h2>Meet <em>Adv. Shobha H.K.</em></h2>
            <p>
              Professional legal guidance with experience and care.
            </p>
          </div>

          <div className="attorney-profile-card">

            <motion.div
              className="attorney-photo-column"
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <div className="attorney-photo-frame">
                <img
                  src="/images/adv-shobha.png"
                  alt="Advocate Shobha H.K."
                  loading="lazy"
                />
              </div>

              <div className="attorney-photo-caption">
                <span>NEEM LEGAL</span>
                <strong>Adv. Shobha H.K.</strong>
              </div>

              <div className="attorney-photo-corner" />
            </motion.div>

            <motion.div
              className="attorney-profile-content"
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <span className="attorney-section-label">
                <i />
                FOUNDER & LEAD ADVOCATE
              </span>

              <h2>Adv. Shobha H.K.</h2>

              <h3>B.Com., LL.B. | Practicing Advocate</h3>

              <div className="attorney-gold-line" />

              <p className="attorney-bio">
                With 25 years of professional experience in the
                legal field, Adv. Shobha H.K. offers legal guidance
                and assistance across a wide range of matters.
                Her practice focuses on understanding client
                concerns, providing practical guidance and
                approaching each matter with professionalism
                and care.
              </p>

              <div className="attorney-credentials">
                {credentials.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div className="attorney-credential" key={item.title}>
                      <div className="attorney-credential-icon">
                        <Icon size={24} strokeWidth={1.5} />
                      </div>

                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.subtitle}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="attorney-profile-bottom">
                <Link to="/contact" className="attorney-green-button">
                  Discuss Your Legal Matter
                  <ArrowRight size={17} />
                </Link>

                <span className="attorney-profile-signature">
                  Professional · Experienced · Dedicated
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="attorney-practice">
        <div className="attorney-container">

          <div className="attorney-section-heading">
            <span className="attorney-kicker">LEGAL EXPERTISE</span>

            <h2>Areas of <em>Practice</em></h2>

            <div className="attorney-heading-divider">
              <span />
              <Scale size={25} />
              <span />
            </div>

            <p>
              A range of legal services and professional assistance
              offered by Adv. Shobha H.K.
            </p>
          </div>

          <div className="attorney-practice-grid">
            {practiceAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <motion.article
                  className="attorney-practice-card"
                  key={area.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: (index % 4) * 0.06,
                  }}
                >
                  <div className="attorney-practice-card-top">
                    <div className="attorney-practice-icon">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  <Link to="/contact" className="attorney-practice-link">
                    Enquire Now
                    <ArrowRight size={15} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="attorney-experience">
        <div className="attorney-container attorney-experience-inner">

          <div className="attorney-experience-medallion">
            <div className="attorney-medallion-inner">
              <Scale size={27} />
              <strong>25+</strong>
              <span>YEARS</span>
              <i />
              <small>EXPERIENCE</small>
            </div>
          </div>

          <div className="attorney-experience-copy">
            <span className="attorney-experience-kicker">
              PROFESSIONAL EXPERIENCE
            </span>

            <h2>A Trusted Legal Professional</h2>

            <p>
              With 25 years of professional experience, Adv. Shobha H.K.
              provides legal guidance and assistance across a wide range
              of matters, with a focus on professional service,
              practical guidance and careful attention to each concern.
            </p>
          </div>

          <div className="attorney-experience-mark">
            <Award size={62} strokeWidth={0.9} />
          </div>
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="attorney-consultation">
        <div className="attorney-consultation-bg" />
        <div className="attorney-consultation-overlay" />

        <div className="attorney-container attorney-consultation-inner">
          <motion.div
            className="attorney-consultation-copy"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="attorney-kicker">
              NEEM LEGAL · PROFESSIONAL ASSISTANCE
            </span>

            <h2>
              Discuss Your
              <em> Legal Matter</em>
            </h2>

            <p>
              Get in touch to discuss your concerns and receive
              professional guidance on the appropriate next steps.
            </p>

            <div className="attorney-consultation-actions">
              <Link to="/contact" className="attorney-gold-button">
                <CalendarDays size={17} />
                Book a Consultation
                <ArrowRight size={17} />
              </Link>

              <a href="tel:9886112141" className="attorney-phone-link">
                <Phone size={18} />
                <span>9886112141</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default Attorneys;
