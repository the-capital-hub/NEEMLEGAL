
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Scale,
  Phone,
  Mail,
  MapPin,
  Clock3,
  User,
  BriefcaseBusiness,
  MessageCircle,
  Send,
  CalendarDays,
  ShieldCheck,
  Users,
  Gavel,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Contact.css";

const legalMatters = [
  "Civil & Criminal Litigation",
  "Property Law & Property Disputes",
  "Family & Matrimonial Matters",
  "Divorce & Family Counselling",
  "Legal Drafting & Documentation",
  "Property Document Verification",
  "Consumer Disputes",
  "Corporate Agreements",
  "Company Incorporation",
  "Mediation & Conciliation",
  "Other Legal Matter",
];

const trustItems = [
  {
    icon: Scale,
    title: "Professional",
    subtitle: "Legal Guidance",
  },
  {
    icon: ShieldCheck,
    title: "Confidential",
    subtitle: "Consultation",
  },
  {
    icon: Users,
    title: "Client Focused",
    subtitle: "Approach",
  },
  {
    icon: Gavel,
    title: "Comprehensive",
    subtitle: "Legal Services",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    legalMatter: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (formStatus.message) {
      setFormStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const phonePattern = /^[0-9+\s()-]{10,16}$/;

    if (!phonePattern.test(formData.phone.trim())) {
      setFormStatus({
        type: "error",
        message: "Please enter a valid phone number.",
      });
      return;
    }

    const subject = encodeURIComponent(
      `Website Enquiry: ${formData.legalMatter}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Legal Matter: ${formData.legalMatter}\n\n` +
      `Message:\n${formData.message}`
    );

    const mailtoLink =
      `mailto:attorneyshobha@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;

    setFormStatus({
      type: "success",
      message:
        "Your email application is opening with your enquiry details. Please send the email to complete your enquiry.",
    });
  };

  return (
    <main className="neem-contact">

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-bg" />
        <div className="contact-hero-overlay" />

        <div className="contact-container contact-hero-inner">
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact-eyebrow">
              <i />
              CONTACT US
            </span>

            <h1>
              Get in <em>Touch</em>
            </h1>

            <p>
              Reach out to discuss your legal concerns and
              receive professional guidance.
            </p>

            <div className="contact-hero-detail">
              <Scale size={19} />
              <span>NEEM LEGAL · Bengaluru</span>
            </div>
          </motion.div>

          <div className="contact-hero-symbol" aria-hidden="true">
            <Scale size={125} strokeWidth={0.8} />
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS AND FORM */}
      <section className="contact-main">
        <div className="contact-container contact-grid">

          {/* CONTACT INFORMATION */}
          <motion.aside
            className="contact-info-card"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="contact-section-kicker">
              WE ARE HERE TO HELP
            </span>

            <h2>Contact <em>Information</em></h2>

            <p className="contact-info-intro">
              Get in touch with NEEM LEGAL for legal
              consultation and assistance.
            </p>

            <div className="contact-info-list">

              <a href="tel:9886112141" className="contact-info-item">
                <span className="contact-info-icon">
                  <Phone size={22} />
                </span>

                <span className="contact-info-text">
                  <strong>Phone</strong>
                  <span>9886112141</span>
                </span>
              </a>

              <a
                href="mailto:attorneyshobha@gmail.com"
                className="contact-info-item"
              >
                <span className="contact-info-icon">
                  <Mail size={22} />
                </span>

                <span className="contact-info-text">
                  <strong>Email</strong>
                  <span>attorneyshobha@gmail.com</span>
                </span>
              </a>

              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <MapPin size={23} />
                </span>

                <span className="contact-info-text">
                  <strong>Office Address</strong>
                  <span>
                    No. 24, A.S.V.N.V. Bhavan,
                    Mezzanine Floor, K.G. Road,
                    Bengaluru, Karnataka 560009, India.
                  </span>
                </span>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <Clock3 size={22} />
                </span>

                <span className="contact-info-text">
                  <strong>Consultation</strong>
                  <span>
                    Contact us to arrange a consultation
                    at a convenient time.
                  </span>
                </span>
              </div>

            </div>

            <div className="contact-info-footer">
              <Scale size={18} />
              <span>NEEM LEGAL · Professional Legal Assistance</span>
            </div>
          </motion.aside>

          {/* ENQUIRY FORM */}
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-form-heading">
              <div className="contact-form-ornament">
                <span />
                <Scale size={31} />
                <span />
              </div>

              <span className="contact-section-kicker">
                SEND US A MESSAGE
              </span>

              <h2>Send Us an Enquiry</h2>

              <p>
                Share your details and we will get in touch
                with you shortly.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="contact-form-row">
                <label className="contact-field">
                  <span className="contact-field-icon">
                    <User size={19} />
                  </span>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                    maxLength={100}
                  />
                </label>

                <label className="contact-field">
                  <span className="contact-field-icon">
                    <Phone size={19} />
                  </span>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    required
                    maxLength={16}
                  />
                </label>
              </div>

              <label className="contact-field">
                <span className="contact-field-icon">
                  <Mail size={20} />
                </span>

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  maxLength={150}
                />
              </label>

              <label className="contact-field">
                <span className="contact-field-icon">
                  <BriefcaseBusiness size={19} />
                </span>

                <select
                  name="legalMatter"
                  value={formData.legalMatter}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Type of Legal Matter *
                  </option>

                  {legalMatters.map((matter) => (
                    <option key={matter} value={matter}>
                      {matter}
                    </option>
                  ))}
                </select>
              </label>

              <label className="contact-field contact-message-field">
                <span className="contact-field-icon">
                  <MessageCircle size={20} />
                </span>

                <textarea
                  name="message"
                  placeholder="Your Message / Brief Description *"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={3000}
                  rows={5}
                />
              </label>

              {formStatus.message && (
                <div
                  className={`contact-form-status ${formStatus.type}`}
                  role="status"
                >
                  {formStatus.type === "success" ? (
                    <CheckCircle2 size={17} />
                  ) : (
                    <MessageCircle size={17} />
                  )}

                  <span>{formStatus.message}</span>
                </div>
              )}

              <button type="submit" className="contact-submit-button">
                Submit Enquiry
                <Send size={18} />
              </button>

              <p className="contact-form-privacy">
                <ShieldCheck size={15} />
                Please avoid sharing highly sensitive personal
                or confidential case information in this form.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* TRUST HIGHLIGHTS */}
      <section className="contact-trust">
        <div className="contact-container contact-trust-grid">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div className="contact-trust-item" key={item.title}>
                <Icon size={31} strokeWidth={1.5} />

                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* DIRECT CONSULTATION CTA */}
      <section className="contact-cta">
        <div className="contact-cta-bg" />
        <div className="contact-cta-overlay" />

        <div className="contact-container contact-cta-inner">

          <div className="contact-cta-visual">
            <div className="contact-cta-icon">
              <Scale size={76} strokeWidth={0.9} />
            </div>
          </div>

          <div className="contact-cta-content">
            <span className="contact-cta-kicker">
              PERSONAL LEGAL ASSISTANCE
            </span>

            <h2>
              Prefer a <em>Direct Consultation?</em>
            </h2>

            <p>
              Call us or send an enquiry to discuss your
              legal matter in detail.
            </p>

            <div className="contact-cta-actions">
              <a
                href="tel:9886112141"
                className="contact-call-button"
              >
                <Phone size={18} />
                Call 9886112141
              </a>

              <Link
                to="/contact"
                className="contact-book-button"
              >
                <CalendarDays size={18} />
                Book a Consultation
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Contact;
