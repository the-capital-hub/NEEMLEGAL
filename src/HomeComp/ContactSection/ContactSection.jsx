
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Scale,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Send,
  CalendarDays,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import "./ContactSection.css";

const legalServices = [
  "Civil and Criminal Litigation",
  "Property Law and Property Disputes",
  "Family and Matrimonial Matters",
  "Divorce and Family Counselling",
  "Legal Documentation and Drafting",
  "Property Verification and Legal Opinions",
  "Consumer Disputes",
  "Corporate Agreements",
  "Mediation and Conciliation",
  "Other Legal Assistance",
];

const contactDetails = [
  {
    icon: MapPin,
    title: "Visit Our Office",
    value:
      "No. 24, A.S.V.N.V. Bhavan, Mezzanine Floor, K.G. Road, Bengaluru, Karnataka 560009",
    href: "https://www.google.com/maps/search/?api=1&query=No.+24+A.S.V.N.V.+Bhavan+K.G.+Road+Bengaluru+Karnataka+560009",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 98861 12141",
    href: "tel:+919886112141",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "attorneyshobha@gmail.com",
    href: "mailto:attorneyshobha@gmail.com",
  },
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

const ContactSection = () => {
  const [formData, setFormData] = useState(initialForm);
  const [formStatus, setFormStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormStatus("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Consultation Enquiry | ${formData.name}`
    );

    const body = encodeURIComponent(
      `Hello NEEM LEGAL,

I would like to enquire about a legal consultation.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || "Not provided"}
Legal Service: ${formData.service}

Message:
${formData.message}

Regards,
${formData.name}`
    );

    const mailtoUrl =
      `mailto:attorneyshobha@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;

    setFormStatus(
      "Your email application should open with your enquiry details. Please review and send the email."
    );
  };

  return (
    <section className="contact-section" id="contact">

      {/* BACKGROUND */}
      <div className="contact-background" aria-hidden="true" />

      <div className="contact-container">

        {/* TOP BRAND */}
        <motion.div
          className="contact-brand"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="contact-brand-line" />
          <Scale size={28} strokeWidth={1.5} />
          <strong>NEEM LEGAL</strong>
          <span className="contact-brand-line" />
        </motion.div>

        <div className="contact-layout">

          {/* LEFT INFORMATION PANEL */}
          <motion.div
            className="contact-information"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact-eyebrow">
              WE ARE HERE TO HELP
            </span>

            <h2>
              Let's Discuss
              <br />
              Your <span>Legal Needs</span>
            </h2>

            <div className="contact-heading-rule">
              <span />
              <i />
              <span />
            </div>

            <p className="contact-intro">
              Every legal matter deserves careful attention.
              Connect with NEEM LEGAL for professional guidance
              and assistance with your legal requirements.
            </p>

            {/* CONTACT INFORMATION */}
            <div className="contact-details-list">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    className="contact-detail-item"
                    href={item.href}
                    target={
                      item.title === "Visit Our Office"
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.title === "Visit Our Office"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                  >
                    <div className="contact-detail-icon">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <div className="contact-detail-text">
                      <span>{item.title}</span>
                      <p>{item.value}</p>
                    </div>

                    <ArrowUpRight
                      className="contact-detail-arrow"
                      size={17}
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* EXPERIENCE NOTE */}
            <div className="contact-experience-note">
              <div className="contact-experience-icon">
                <Scale size={23} strokeWidth={1.5} />
              </div>

              <div>
                <strong>25 Years of Experience</strong>
                <p>
                  Professional legal practice led by Adv. Shobha H.K.
                </p>
              </div>
            </div>

            {/* OFFICE LOCATION BUTTON */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=No.+24+A.S.V.N.V.+Bhavan+K.G.+Road+Bengaluru+Karnataka+560009"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-location-button"
            >
              <MapPin size={18} />
              <span>Get Directions</span>
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

          {/* RIGHT FORM PANEL */}
          <motion.div
            className="consultation-card"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="consultation-card-top">
              <div className="consultation-card-icon">
                <CalendarDays size={27} strokeWidth={1.5} />
              </div>

              <div>
                <span className="consultation-small-label">
                  GET PROFESSIONAL GUIDANCE
                </span>
                <h3>Request a Consultation</h3>
                <p>
                  Tell us how we can assist you.
                </p>
              </div>
            </div>

            <div className="consultation-card-divider" />

            <form
              className="consultation-form"
              onSubmit={handleSubmit}
            >
              <div className="consultation-fields">

                {/* FULL NAME */}
                <div className="consultation-field">
                  <label htmlFor="contact-name">
                    Full Name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    minLength={2}
                    maxLength={80}
                    required
                  />
                </div>

                {/* PHONE */}
                <div className="consultation-field">
                  <label htmlFor="contact-phone">
                    Phone Number <span>*</span>
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="Your contact number"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    pattern="[0-9+() -]{10,16}"
                    title="Enter a valid contact number"
                    required
                  />
                </div>

                {/* EMAIL */}
                <div className="consultation-field">
                  <label htmlFor="contact-email">
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </div>

                {/* LEGAL SERVICE */}
                <div className="consultation-field">
                  <label htmlFor="contact-service">
                    Legal Service <span>*</span>
                  </label>

                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Choose a legal service
                    </option>

                    {legalServices.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* MESSAGE */}
                <div className="consultation-field consultation-message">
                  <label htmlFor="contact-message">
                    How Can We Help You? <span>*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Briefly explain your legal concern..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    minLength={10}
                    maxLength={1500}
                    required
                  />
                </div>
              </div>

              {/* FORM STATUS */}
              {formStatus && (
                <div
                  className="consultation-status"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 size={17} />
                  <p>{formStatus}</p>
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="consultation-submit"
              >
                <span>Request Consultation</span>
                <Send size={17} />
              </button>

              <p className="consultation-privacy">
                <Scale size={14} />
                Your enquiry will be directed to NEEM LEGAL.
              </p>
            </form>
          </motion.div>
        </div>

        {/* BOTTOM NOTE */}
        <div className="contact-bottom-note">
          <span />
          <p>
            Adv. Shobha H.K. <i>•</i> B.Com., LL.B. <i>•</i>
            Practicing Advocate
          </p>
          <span />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
