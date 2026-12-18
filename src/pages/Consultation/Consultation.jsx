
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Scale,
  UserRound,
  ShieldCheck,
  CalendarDays,
  Clock,
  IndianRupee,
  Hourglass,
  MapPin,
  Phone,
  Mail,
  User,
  BriefcaseBusiness,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Send,
} from "lucide-react";
import "./Consultation.css";

const timeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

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

const consultationFeatures = [
  {
    icon: UserRound,
    title: "One to One",
    subtitle: "Consultation",
  },
  {
    icon: ShieldCheck,
    title: "Confidential",
    subtitle: "Discussion",
  },
  {
    icon: Scale,
    title: "Practical",
    subtitle: "Legal Advice",
  },
  {
    icon: CalendarDays,
    title: "Convenient",
    subtitle: "Scheduling",
  },
];

const consultationInfo = [
  {
    icon: Clock,
    title: "Consultation Mode",
    description: "In Person  |  Phone  |  Online",
  },
  {
    icon: IndianRupee,
    title: "Consultation Fee",
    description: "To be discussed based on the nature of your matter.",
  },
  {
    icon: Hourglass,
    title: "Duration",
    description: "Duration will be confirmed during appointment scheduling.",
  },
  {
    icon: MapPin,
    title: "Office Location",
    description:
      "No. 24, A.S.V.N.V. Bhavan, Mezzanine Floor, K.G. Road, Bengaluru, Karnataka 560009.",
  },
];

const Consultation = () => {
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    mode: "In Person",
    name: "",
    phone: "",
    email: "",
    legalMatter: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "date" ? { time: "" } : {}),
    }));

    setStatus({ type: "", message: "" });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.date || !formData.time) {
      setStatus({
        type: "error",
        message: "Please select your preferred date and time.",
      });
      return;
    }

    const phonePattern = /^[0-9+\s()-]{10,16}$/;

    if (!phonePattern.test(formData.phone.trim())) {
      setStatus({
        type: "error",
        message: "Please enter a valid phone number.",
      });
      return;
    }

    const subject = encodeURIComponent(
      "Consultation Request from " + formData.name
    );

    const body = encodeURIComponent(
      `CONSULTATION REQUEST\n\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Preferred Date: ${formData.date}\n` +
      `Preferred Time: ${formData.time}\n` +
      `Consultation Mode: ${formData.mode}\n` +
      `Legal Matter: ${formData.legalMatter}\n\n` +
      `Description:\n${formData.message}`
    );

    window.location.href =
      `mailto:attorneyshobha@gmail.com?subject=${subject}&body=${body}`;

    setStatus({
      type: "success",
      message:
        "Your email application is opening with your consultation request. Please send the email to complete your enquiry.",
    });
  };

  return (
    <main className="neem-consultation">

      {/* HERO */}
      <section className="consult-hero">
        <div className="consult-hero-bg" />
        <div className="consult-hero-overlay" />

        <div className="consult-container consult-hero-inner">
          <motion.div
            className="consult-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="consult-eyebrow">
              <i />
              LEGAL CONSULTATION
            </span>

            <h1>
              Book a Legal
              <em>Consultation</em>
            </h1>

            <p>
              Get professional legal guidance for your matter
              with Adv. Shobha H.K.
            </p>

            <div className="consult-hero-caption">
              <Scale size={19} />
              <span>NEEM LEGAL · Bengaluru</span>
            </div>
          </motion.div>

          <div className="consult-hero-symbol" aria-hidden="true">
            <Scale size={155} strokeWidth={0.8} />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="consult-features">
        <div className="consult-container consult-features-grid">
          {consultationFeatures.map((item) => {
            const Icon = item.icon;

            return (
              <div className="consult-feature" key={item.title}>
                <Icon size={34} strokeWidth={1.5} />

                <div>
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOOKING SECTION */}
      <section className="consult-main">
        <div className="consult-container consult-layout">

          {/* INFORMATION */}
          <motion.aside
            className="consult-info-card"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="consult-kicker">PLAN YOUR VISIT</span>

            <h2>
              Consultation
              <em>Information</em>
            </h2>

            <p className="consult-info-intro">
              Understand the consultation process and share
              your preferred appointment details.
            </p>

            <div className="consult-info-list">
              {consultationInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="consult-info-item" key={item.title}>
                    <span className="consult-info-icon">
                      <Icon size={22} />
                    </span>

                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="consult-info-contact">
              <span>NEED HELP BOOKING?</span>

              <a href="tel:9886112141">
                <Phone size={17} />
                9886112141
              </a>

              <a href="mailto:attorneyshobha@gmail.com">
                <Mail size={17} />
                attorneyshobha@gmail.com
              </a>
            </div>
          </motion.aside>

          {/* BOOKING FORM */}
          <motion.div
            className="consult-booking-card"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="consult-form-heading">
              <div className="consult-form-ornament">
                <span />
                <Scale size={30} />
                <span />
              </div>

              <span className="consult-kicker">
                SCHEDULE AN APPOINTMENT
              </span>

              <h2>Book Your Consultation</h2>

              <p>
                Select your preferred date and time, share your
                details and we will contact you to confirm.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="consult-form">

              {/* DATE AND TIME */}
              <div className="consult-selection-grid">

                <div className="consult-form-group">
                  <label htmlFor="consult-date">
                    <CalendarDays size={17} />
                    Select a Date <span>*</span>
                  </label>

                  <input
                    id="consult-date"
                    className="consult-input"
                    type="date"
                    name="date"
                    value={formData.date}
                    min={today}
                    onChange={handleChange}
                    required
                  />
                  <small>Choose your preferred appointment date.</small>
                </div>

                <div className="consult-form-group">
                  <label>
                    <Clock size={17} />
                    Select Time <span>*</span>
                  </label>

                  <div className="consult-time-grid">
                    {timeSlots.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        className={
                          formData.time === slot
                            ? "consult-time-slot selected"
                            : "consult-time-slot"
                        }
                        onClick={() =>
                          setFormData((previous) => ({
                            ...previous,
                            time: slot,
                          }))
                        }
                        aria-pressed={formData.time === slot}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  <small>
                    Preferred slots are subject to confirmation.
                  </small>
                </div>
              </div>

              {/* CONSULTATION MODE */}
              <div className="consult-form-group">
                <label>
                  <Scale size={17} />
                  Consultation Mode <span>*</span>
                </label>

                <div className="consult-mode-options">
                  {["In Person", "Phone", "Online"].map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      className={
                        formData.mode === mode
                          ? "consult-mode-option active"
                          : "consult-mode-option"
                      }
                      onClick={() =>
                        setFormData((previous) => ({
                          ...previous,
                          mode,
                        }))
                      }
                      aria-pressed={formData.mode === mode}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* PERSONAL DETAILS */}
              <div className="consult-fields-grid">
                <label className="consult-field">
                  <User size={18} />

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </label>

                <label className="consult-field">
                  <Phone size={18} />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    maxLength={16}
                    required
                  />
                </label>

                <label className="consult-field">
                  <Mail size={18} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={150}
                    required
                  />
                </label>

                <label className="consult-field">
                  <BriefcaseBusiness size={18} />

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
              </div>

              {/* MESSAGE */}
              <label className="consult-field consult-textarea-field">
                <MessageCircle size={19} />

                <textarea
                  name="message"
                  placeholder="Brief Description of Your Matter *"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  maxLength={2500}
                  required
                />
              </label>

              {status.message && (
                <div
                  className={`consult-status ${status.type}`}
                  role="status"
                >
                  {status.type === "success" ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <MessageCircle size={18} />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                className="consult-submit-button"
              >
                <CalendarDays size={19} />
                Book Consultation
                <ArrowRight size={19} />
              </button>

              <p className="consult-form-note">
                <ShieldCheck size={15} />
                Your appointment request is subject to confirmation.
                Avoid sharing highly sensitive case information here.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="consult-cta">
        <div className="consult-cta-bg" />
        <div className="consult-cta-overlay" />

        <div className="consult-container consult-cta-inner">
          <div className="consult-cta-visual">
            <Scale size={82} strokeWidth={0.9} />
          </div>

          <div className="consult-cta-content">
            <span>NEED IMMEDIATE LEGAL ASSISTANCE?</span>

            <h2>
              Speak with <em>Our Team</em>
            </h2>

            <p>
              Call us directly to discuss your matter and
              understand the next steps.
            </p>
          </div>

          <a
            href="tel:9886112141"
            className="consult-call-button"
          >
            <Phone size={19} />
            Call 9886112141
          </a>
        </div>
      </section>

    </main>
  );
};

export default Consultation;
