
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  Scale,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

import "./Footer.css";

// ========================================
// NAVIGATION LINKS
// ========================================

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Neem Legal", href: "/about" },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "Working Process", href: "/#working-process" },
  { label: "Contact & Consultation", href: "/contact" },
];

// ========================================
// ALL 14 SERVICES
// ========================================

const practiceLinks = [
  {
    label: "Civil & Criminal Litigation",
    href: "/services/civil-criminal-litigation",
  },
  {
    label: "Property Law & Disputes",
    href: "/services/property-law-disputes",
  },
  {
    label: "Family Disputes & Counselling",
    href: "/services/family-disputes-counselling",
  },
  {
    label: "Divorce & Matrimonial Matters",
    href: "/services/divorce-matrimonial-matters",
  },
  {
    label: "Property Verification & Legal Opinions",
    href: "/services/property-verification-legal-opinions",
  },
  {
    label: "Consumer Disputes & Protection",
    href: "/services/consumer-disputes-protection",
  },
  {
    label: "Legal Document Drafting & Vetting",
    href: "/services/legal-document-drafting-vetting",
  },
  {
    label: "Sale Deed Registration",
    href: "/services/sale-deed-registration",
  },
  {
    label: "Gift & Trust Deed Registration",
    href: "/services/gift-trust-deed-registration",
  },
  {
    label: "General Power of Attorney",
    href: "/services/general-power-of-attorney",
  },
  {
    label: "Partition Deeds & Property Agreements",
    href: "/services/partition-deeds-property-agreements",
  },
  {
    label: "Corporate Agreements & Documentation",
    href: "/services/corporate-agreements-documentation",
  },
  {
    label: "Company & Entity Incorporation",
    href: "/services/company-entity-incorporation",
  },
  {
    label: "Mediation & Conciliation Services",
    href: "/services/mediation-conciliation-services",
  },
];

// ========================================
// CONTACT INFORMATION
// ========================================

const contactItems = [
  {
    icon: MapPin,
    title: "Office Address",
    value:
      "No. 24, A.S.V.N.V. Bhavan, Mezzanine Floor, K.G. Road, Bengaluru, Karnataka 560009",
    href:
      "https://www.google.com/maps/search/?api=1&query=No.+24+A.S.V.N.V.+Bhavan+K.G.+Road+Bengaluru+Karnataka+560009",
    external: true,
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98861 12141",
    href: "tel:+919886112141",
  },
  {
    icon: Mail,
    title: "Email",
    value: "attorneyshobha@gmail.com",
    href: "mailto:attorneyshobha@gmail.com",
  },
];

// ========================================
// FOOTER COMPONENT
// ========================================

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="neem-footer" id="site-footer">

      {/* BACKGROUND LAYERS */}

      <div className="footer-background" aria-hidden="true" />
      <div className="footer-overlay" aria-hidden="true" />
      <div className="footer-top-line" aria-hidden="true" />

      <div className="footer-container">

        {/* TOP BRAND STRIP */}

        <motion.div
          className="footer-top-brand"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-top-brand-mark">
            <Scale size={24} strokeWidth={1.4} />
          </div>

          <div className="footer-top-brand-text">
            <span>NEEM LEGAL</span>
            <p>Professional Legal Guidance</p>
          </div>

          <div className="footer-top-brand-rule" />

          <p className="footer-top-brand-message">
            Experience. Integrity. Commitment.
          </p>
        </motion.div>

        {/* MAIN FOOTER CONTENT */}

        <div className="footer-main">

          {/* BRAND INTRODUCTION */}

          <motion.div
            className="footer-brand-block"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="footer-logo-link">
              <img
                src="/neem-legal-logo.png"
                alt="NEEM LEGAL"
                className="footer-logo"
                loading="lazy"
              />
            </Link>

            <div className="footer-brand-caption">
              <span />
              <p>LAW. ADVICE. SOLUTIONS.</p>
              <span />
            </div>

            <p className="footer-brand-description">
              NEEM LEGAL is a Bengaluru based legal practice
              led by Adv. Shobha H.K. Dedicated to providing
              professional guidance, practical legal assistance
              and attentive client service.
            </p>

            <div className="footer-experience-card">
              <div className="footer-experience-number">
                <strong>25</strong>
                <span>+</span>
              </div>

              <div className="footer-experience-copy">
                <strong>Years of Experience</strong>
                <span>Professional Legal Practice</span>
              </div>
            </div>
          </motion.div>

          {/* EXPLORE NAVIGATION */}

          <motion.div
            className="footer-content-column"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="footer-column-heading">
              <span className="footer-heading-index">01</span>
              <h3>Explore</h3>
            </div>

            <div className="footer-heading-accent" />

            <ul className="footer-navigation-list">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link to={item.href}>
                    <ChevronRight size={15} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ALL 14 SERVICES */}

          <motion.div
            className="footer-content-column footer-services-column"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="footer-column-heading">
              <span className="footer-heading-index">02</span>
              <h3>Our Services</h3>
            </div>

            <div className="footer-heading-accent" />

            <ul className="footer-navigation-list">
              {practiceLinks.map((item) => (
                <li key={item.href}>
                  <Link to={item.href}>
                    <ChevronRight size={15} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT INFORMATION */}

          <motion.div
            className="footer-content-column footer-contact-block"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="footer-column-heading">
              <span className="footer-heading-index">03</span>
              <h3>Contact Us</h3>
            </div>

            <div className="footer-heading-accent" />

            <div className="footer-contact-list">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    className="footer-contact-card"
                    target={item.external ? "_blank" : undefined}
                    rel={
                      item.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    <div className="footer-contact-symbol">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>

                    <div className="footer-contact-copy">
                      <span>{item.title}</span>
                      <p>{item.value}</p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="footer-contact-open"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>

        </div>

        {/* PROFESSIONAL CREDENTIAL STRIP */}

        <div className="footer-credential">
          <div className="footer-credential-icon">
            <ShieldCheck size={22} strokeWidth={1.5} />
          </div>

          <p>
            <strong>Adv. Shobha H.K.</strong>
            <span>B.Com., LL.B.</span>
            <span>Practicing Advocate</span>
          </p>

          <span className="footer-credential-divider" />

          <p className="footer-credential-note">
            Professional Guidance with Experience and Integrity
          </p>
        </div>

        {/* BOTTOM BAR */}

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {year} NEEM LEGAL. All Rights Reserved.
          </p>

          <div className="footer-bottom-links">
            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            <span />

            <Link to="/terms-and-conditions">
              Terms & Conditions
            </Link>
          </div>

          <Link to="/" className="footer-back-top">
            <span>NEEM LEGAL</span>
            <Scale size={19} />
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
