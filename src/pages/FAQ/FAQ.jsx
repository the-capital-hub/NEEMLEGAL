
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scale,
  Plus,
  Minus,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CalendarDays,
  MessageCircle,
  Gavel,
  FileText,
  Clock3,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./FAQ.css";

const faqData = [
  {
    question: "What types of legal services do you offer?",
    answer:
      "NEEM LEGAL offers legal assistance in civil and criminal litigation, property law and disputes, family and matrimonial matters, legal drafting and documentation, consumer disputes, corporate agreements, company incorporation, mediation and conciliation.",
  },
  {
    question: "How can I book a consultation?",
    answer:
      "You can contact NEEM LEGAL by phone or email, or submit an enquiry through the Contact page. Our office will help you with the next steps for arranging a consultation.",
  },
  {
    question: "Do I need to bring any documents for the first consultation?",
    answer:
      "If available, bring documents related to your legal matter, such as notices, agreements, property papers, court documents or relevant correspondence. The documents required will depend on the nature of your concern.",
  },
  {
    question: "Can you represent me in court proceedings?",
    answer:
      "Legal representation may be available for matters within the advocate's area of practice and subject to case assessment, applicable law and professional requirements. Please contact us to discuss the details of your matter.",
  },
  {
    question: "How are your legal fees determined?",
    answer:
      "Fees depend on the nature, complexity and requirements of the matter, as well as the professional work involved. The applicable fee structure can be discussed during your initial enquiry or consultation.",
  },
  {
    question: "Do you handle both individual and business legal matters?",
    answer:
      "Yes. Services include individual legal matters such as property and family disputes, as well as business related requirements such as corporate agreements, legal documentation and incorporation of legal entities.",
  },
  {
    question: "Where is your office located?",
    answer:
      "NEEM LEGAL is located at No. 24, A.S.V.N.V. Bhavan, Mezzanine Floor, K.G. Road, Bengaluru, Karnataka 560009, India.",
  },
  {
    question: "Do you assist with property document verification?",
    answer:
      "Yes. Services include property document verification, legal opinions, drafting and vetting of property documents, and assistance with relevant deeds and agreements.",
  },
  {
    question: "Do you provide mediation and conciliation services?",
    answer:
      "NEEM LEGAL offers mediation and conciliation services to assist parties in exploring appropriate ways to resolve disputes. The suitability of these processes depends on the circumstances and nature of the matter.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <main className="neem-faq">

      {/* HERO SECTION */}
      <section className="faq-hero">
        <div className="faq-hero-bg" />
        <div className="faq-hero-overlay" />

        <div className="faq-container faq-hero-inner">
          <motion.div
            className="faq-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="faq-eyebrow">
              <i />
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h1>FAQs</h1>

            <p>
              Find answers to common questions about our legal
              services, consultation process and professional
              assistance.
            </p>
          </motion.div>

          <div className="faq-hero-decoration" aria-hidden="true">
            <Scale size={115} strokeWidth={0.8} />
            <span>NEEM LEGAL</span>
          </div>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section className="faq-main">
        <div className="faq-container faq-layout">

          {/* CONTACT CARD */}
          <motion.aside
            className="faq-contact-card"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="faq-contact-watermark">
              <MessageCircle size={95} />
            </div>

            <span className="faq-contact-label">NEED ASSISTANCE?</span>

            <h2>
              Have a
              <em> Question?</em>
            </h2>

            <p className="faq-contact-description">
              Can't find the answer you're looking for?
              Get in touch with us for professional guidance
              regarding your legal concerns.
            </p>

            <Link to="/contact" className="faq-contact-button">
              Contact Us
              <ArrowRight size={18} />
            </Link>

            <div className="faq-contact-divider" />

            <div className="faq-contact-details">
              <a href="tel:9886112141" className="faq-contact-item">
                <span className="faq-contact-icon">
                  <Phone size={19} />
                </span>
                <span>9886112141</span>
              </a>

              <a
                href="mailto:attorneyshobha@gmail.com"
                className="faq-contact-item"
              >
                <span className="faq-contact-icon">
                  <Mail size={19} />
                </span>
                <span>attorneyshobha@gmail.com</span>
              </a>

              <div className="faq-contact-item">
                <span className="faq-contact-icon">
                  <MapPin size={20} />
                </span>
                <span>Bengaluru, Karnataka</span>
              </div>
            </div>

            <div className="faq-contact-hours">
              <Clock3 size={16} />
              <span>Contact us to arrange a consultation.</span>
            </div>
          </motion.aside>

          {/* QUESTIONS */}
          <div className="faq-questions">

            <div className="faq-heading">
              <div className="faq-heading-ornament">
                <span />
                <Scale size={27} />
                <span />
              </div>

              <span className="faq-section-kicker">
                HOW CAN WE HELP?
              </span>

              <h2>Common Questions</h2>

              <p>
                Answers to frequently asked questions about
                our legal services.
              </p>
            </div>

            <div className="faq-accordion">
              {faqData.map((faq, index) => {
                const isOpen = activeIndex === index;

                return (
                  <motion.div
                    className={`faq-item ${isOpen ? "is-open" : ""}`}
                    key={faq.question}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(index * 0.035, 0.2),
                    }}
                  >
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span className="faq-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="faq-question-text">
                        {faq.question}
                      </span>

                      <span className="faq-toggle-icon">
                        {isOpen ? (
                          <Minus size={18} />
                        ) : (
                          <Plus size={18} />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-answer-${index}`}
                          className="faq-answer-wrapper"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: "easeInOut",
                          }}
                        >
                          <div className="faq-answer">
                            <p>{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            <div className="faq-bottom-note">
              <Gavel size={18} />
              <p>
                Every legal matter is different. Contact us to
                discuss your particular circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONSULTATION CTA */}
      <section className="faq-cta">
        <div className="faq-cta-bg" />
        <div className="faq-cta-overlay" />

        <div className="faq-container faq-cta-inner">
          <div className="faq-cta-visual">
            <div className="faq-cta-visual-icon">
              <Gavel size={65} strokeWidth={1} />
            </div>
            <div className="faq-cta-visual-line" />
            <span>NEEM LEGAL</span>
          </div>

          <div className="faq-cta-content">
            <span className="faq-cta-kicker">
              WE ARE HERE TO HELP
            </span>

            <h2>
              Still Have a
              <em> Question?</em>
            </h2>

            <p>
              Reach out to our team for professional legal
              guidance and assistance.
            </p>
          </div>

          <Link to="/contact" className="faq-cta-button">
            <CalendarDays size={18} />
            Book a Consultation
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default FAQ;
