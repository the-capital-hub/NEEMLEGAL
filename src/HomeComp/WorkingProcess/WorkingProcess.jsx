
import React from "react";
import { motion } from "framer-motion";
import {
  Scale,
  MessageCircle,
  FileSearch,
  BookOpen,
  ClipboardCheck,
} from "lucide-react";
import "./WorkingProcess.css";

const processSteps = [
  {
    number: "01",
    title: "Initial",
    secondTitle: "Consultation",
    description:
      "Share your legal concerns and requirements with us. We begin by understanding your matter and objectives.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Case",
    secondTitle: "Assessment",
    description:
      "Relevant documents and case details are reviewed to understand the matter and identify important legal aspects.",
    icon: FileSearch,
  },
  {
    number: "03",
    title: "Legal",
    secondTitle: "Strategy",
    description:
      "An appropriate legal approach is discussed, with clear guidance about the possible next steps.",
    icon: BookOpen,
  },
  {
    number: "04",
    title: "Professional",
    secondTitle: "Assistance",
    description:
      "Legal documentation, representation or further assistance is provided according to the agreed scope.",
    icon: ClipboardCheck,
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: index * 0.15,
      ease: "easeOut",
    },
  }),
};

const WorkingProcess = () => {
  return (
    <section className="working-process-section" id="working-process">
      <div className="working-process-background">
        <div className="process-bg-circle process-bg-circle-one" />
        <div className="process-bg-circle process-bg-circle-two" />
        <Scale className="process-watermark" strokeWidth={0.7} />
      </div>

      <div className="working-process-container">

        {/* SECTION HEADER */}
        <motion.header
          className="working-process-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="working-process-brand">
            <span />
            <Scale size={35} strokeWidth={1.5} />
            <strong>NEEM LEGAL</strong>
            <span />
          </div>

          <span className="working-process-eyebrow">
            OUR APPROACH
          </span>

          <h2>
            Our Working <span>Process</span>
          </h2>

          <div className="process-title-divider">
            <span />
            <i />
            <span />
          </div>

          <p>
            A clear, transparent and client-focused process to provide
            reliable legal assistance.
          </p>
        </motion.header>

        {/* PROCESS CARDS */}
        <div className="working-process-timeline">
          <div className="process-connecting-line">
            <span />
          </div>

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                className="process-card"
                key={step.number}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -7 }}
              >
                {/* NUMBER */}
                <div className="process-number">
                  {step.number}
                </div>

                {/* ICON */}
                <div className="process-icon-wrap">
                  <Icon
                    className="process-card-icon"
                    strokeWidth={1.6}
                  />
                </div>

                {/* TITLE */}
                <h3>
                  {step.title}
                  <span>{step.secondTitle}</span>
                </h3>

                <div className="process-card-divider" />

                {/* DESCRIPTION */}
                <p>{step.description}</p>

                {/* CARD DECORATION */}
                <div className="process-card-bottom">
                  <span className="process-card-gold" />
                  <span className="process-card-green" />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM NOTE */}
        <motion.div
          className="working-process-footer"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="process-footer-line" />
          <p>
            Clear Guidance <span>•</span> Professional Approach
            <span>•</span> Client Focused Assistance
          </p>
          <span className="process-footer-line" />
        </motion.div>
      </div>

      {/* BOTTOM WAVE */}
      <div className="working-process-wave">
        <div className="process-wave-gold" />
        <div className="process-wave-green" />
      </div>
    </section>
  );
};

export default WorkingProcess;
