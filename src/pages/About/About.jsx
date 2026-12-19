
import React from "react";
import { motion } from "framer-motion";
import {
  Scale,
  GraduationCap,
  ShieldCheck,
  Target,
  Users,
  FileText,
  Home,
  Handshake,
  Gavel,
  BriefcaseBusiness,
  ArrowRight,
  Award,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./About.css";

const legalServices = [
  { icon: Scale, title: "Civil Matters" },
  { icon: Users, title: "Family Law" },
  { icon: Home, title: "Property & Real Estate" },
  { icon: FileText, title: "Documentation & Drafting" },
  { icon: Handshake, title: "Agreements & Legal Notices" },
  { icon: Gavel, title: "Other Legal Services" },
];

const values = [
  {
    icon: Target,
    title: "Client Focused",
    description:
      "Understanding individual concerns and providing appropriate legal guidance.",
  },
  {
    icon: Scale,
    title: "Ethical Practice",
    description:
      "A professional approach guided by integrity, responsibility and legal discipline.",
  },
  {
    icon: Users,
    title: "Personal Attention",
    description:
      "Careful consideration of each matter with clear and respectful communication.",
  },
];

const galleryImages = [
  {
    src: "/images/office-interior-3.png",
    alt: "NEEM LEGAL office entrance and reception",
    title: "Our Office",
  },
  {
    src: "/images/office-interior-2.png",
    alt: "NEEM LEGAL office workspace and professional records",
    title: "Our Workspace",
  },
  {
    src: "/images/office-awards.png",
    alt: "Awards and professional recognition displayed at the office",
    title: "Professional Recognition",
  },
];

const About = () => {
  return (
    <main className="neem-about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-bg" />

        <div className="about-hero-overlay" />

        <div className="about-hero-container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="about-eyebrow">
              <i />
              ABOUT NEEM LEGAL
            </span>

            <h1>
              A Trusted Legal Practice
              <span> Built on Experience</span>
            </h1>

            <p>
              NEEM LEGAL is committed to providing professional,
              practical and reliable legal assistance with a
              client focused approach.
            </p>

            <div className="about-hero-meta">
              <span>
                <Scale size={17} />
                Professional Legal Guidance
              </span>
              <span>
                <ShieldCheck size={17} />
                Integrity & Commitment
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story section-ivory">
        <div className="about-story-container">

          <motion.div
            className="about-story-image"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/images/office-interior-1.png"
              alt="NEEM LEGAL office"
              loading="lazy"
            />

            <div className="about-story-image-label">
              <span>NEEM LEGAL</span>
              <p>Our Professional Space</p>
            </div>
          </motion.div>

          <motion.div
            className="about-story-content"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-section-eyebrow">
              THE PRACTICE
            </span>

            <h2>Our Story</h2>

            <div className="about-title-rule">
              <span />
              <i />
              <span />
            </div>

            <p>
              NEEM LEGAL is a Bengaluru based legal practice
              led by Adv. Shobha H.K., dedicated to providing
              professional legal services and practical guidance
              across a range of legal matters.
            </p>

            <p>
              With over 25 years of professional experience,
              the practice emphasises careful attention,
              clear communication and a responsible approach
              to the legal concerns of individuals and families.
            </p>

            <p>
              Our objective is to make legal assistance more
              accessible through considered guidance, proper
              documentation and attentive professional service.
            </p>

            <div className="about-story-points">
              <div>
                <CheckCircle2 size={18} />
                <span>Professional Legal Guidance</span>
              </div>
              <div>
                <CheckCircle2 size={18} />
                <span>Practical and Client Focused Approach</span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ADVOCATE PROFILE */}
      <section className="about-advocate">
        <div className="about-advocate-container">

          <motion.div
            className="about-advocate-photo-wrap"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-advocate-photo">
              <img
                src="/adv-shobha.png"
                alt="Advocate Shobha H.K."
                loading="lazy"
              />
            </div>

            <div className="about-experience-seal">
              <span className="about-seal-top">YEARS OF</span>
              <strong>25+</strong>
              <span className="about-seal-bottom">EXPERIENCE</span>
            </div>
          </motion.div>

          <motion.div
            className="about-advocate-details"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-advocate-eyebrow">
              <i />
              MEET YOUR ADVOCATE
            </span>

            <h2>Adv. Shobha H.K.</h2>

            <div className="about-qualification">
              B.Com., LL.B. <span /> Practicing Advocate
            </div>

            <p className="about-advocate-description">
              Adv. Shobha H.K. brings over 25 years of
              professional experience to her legal practice.
              Her approach emphasises professional responsibility,
              careful legal preparation and practical guidance
              for clients navigating legal matters.
            </p>

            <p className="about-advocate-description">
              With a commitment to attentive service and
              clear communication, she works to help clients
              understand their legal options and the processes
              relevant to their matters.
            </p>

            <Link to="/contact" className="about-profile-link">
              Contact for Consultation
              <ArrowRight size={17} />
            </Link>
          </motion.div>

          <div className="about-advocate-facts">
            <div className="about-fact-item">
              <GraduationCap />
              <div>
                <strong>Qualification</strong>
                <span>B.Com., LL.B.</span>
              </div>
            </div>

            <div className="about-fact-item">
              <Scale />
              <div>
                <strong>Experience</strong>
                <span>25+ Years in Legal Practice</span>
              </div>
            </div>

            <div className="about-fact-item">
              <ShieldCheck />
              <div>
                <strong>Professional Focus</strong>
                <span>Responsible Legal Guidance</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* LEGAL EXPERTISE */}
      <section className="about-expertise section-ivory">
        <div className="about-section-heading">
          <span className="about-section-eyebrow">
            HOW WE CAN HELP
          </span>

          <h2>Our Legal Expertise</h2>

          <div className="about-title-rule centered">
            <span />
            <i />
            <span />
          </div>

          <p>
            Professional assistance across a range of legal matters.
          </p>
        </div>

        <div className="about-expertise-grid">
          {legalServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                className="about-expertise-item"
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
              >
                <div className="about-expertise-icon">
                  <Icon size={30} strokeWidth={1.5} />
                </div>

                <h3>{service.title}</h3>

                <Link
                  to="/practice-areas"
                  aria-label={`Explore ${service.title}`}
                >
                  <ArrowRight size={17} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* MISSION AND APPROACH */}
      <section className="about-mission section-ivory">
        <div className="about-mission-container">

          <div className="about-mission-copy">
            <span className="about-section-eyebrow">
              OUR PURPOSE
            </span>

            <h2>Our Mission & Approach</h2>

            <p>
              To provide sincere, practical and effective legal
              assistance, with a focus on helping clients understand
              their legal options and protecting their rights and interests.
            </p>

            <p>
              We believe that professional guidance should be
              accessible, clear and grounded in integrity,
              confidentiality and responsibility.
            </p>
          </div>

          <div className="about-values-list">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  className="about-value-item"
                  key={value.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  <div className="about-value-icon">
                    <Icon size={27} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* OFFICE GALLERY */}
      <section className="about-gallery section-ivory">
        <div className="about-section-heading">
          <span className="about-section-eyebrow">
            A LOOK INSIDE
          </span>

          <h2>Our Office & Recognition</h2>

          <div className="about-title-rule centered">
            <span />
            <i />
            <span />
          </div>

          <p>
            A glimpse into our professional workspace and recognitions.
          </p>
        </div>

        <div className="about-gallery-grid">
          {galleryImages.map((image, index) => (
            <motion.figure
              className="about-gallery-card"
              key={image.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
              />

              <figcaption>
                <span>{image.title}</span>
                <ArrowRight size={18} />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* CONSULTATION CTA */}
      <section className="about-consultation">
        <div className="about-consultation-bg" />

        <div className="about-consultation-overlay" />

        <div className="about-consultation-content">
          <span className="about-consultation-eyebrow">
            PROFESSIONAL LEGAL GUIDANCE
          </span>

          <h2>Let Us Discuss Your Legal Concerns</h2>

          <p>
            Connect with NEEM LEGAL for professional guidance
            and assistance with your legal matter.
          </p>

          <Link to="/contact" className="about-consultation-button">
            <Phone size={17} />
            Book a Consultation
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default About;
