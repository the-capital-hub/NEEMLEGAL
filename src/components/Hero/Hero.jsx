
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Award,
  Scale,
  ShieldCheck
} from 'lucide-react';

import './Hero.css';

const highlights = [
  {
    icon: Award,
    title: '25 Years',
    subtitle: 'Professional Experience'
  },
  {
    icon: Scale,
    title: 'Trusted',
    subtitle: 'Legal Guidance'
  },
  {
    icon: ShieldCheck,
    title: 'Client First',
    subtitle: 'Professional Approach'
  }
];

export default function Hero() {
  return (
    <section className="neem-hero">

      <div className="neem-hero-background" aria-hidden="true" />
      <div className="neem-hero-overlay" aria-hidden="true" />

      <div className="neem-hero-container container">

        {/* LEFT CONTENT */}
        <motion.div
          className="neem-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="neem-hero-eyebrow">
            <span />
            NEEM LEGAL
            <span />
          </div>

          <h1>
            Trusted Legal
            <br />
            Guidance.
            <br />
            <em>Stronger</em> Solutions.
          </h1>

          <p className="neem-hero-description">
            Professional legal guidance backed by{' '}
            <strong>25 years of experience.</strong>{' '}
            Dedicated to providing practical, reliable and
            client focused legal solutions for individuals,
            families and businesses.
          </p>

          <div className="neem-hero-advocate">
            <span className="neem-hero-advocate-line" />
            <div>
              <h2>ADV. SHOBHA H.K.</h2>
              <p>B.Com., LL.B. | Practicing Advocate</p>
            </div>
          </div>

          <div className="neem-hero-actions">
            <Link
              to="/consultation"
              className="neem-hero-btn neem-hero-btn-primary"
            >
              <CalendarDays size={19} />
              Book a Consultation
              <ArrowRight size={19} />
            </Link>

            <Link
              to="/practice-areas"
              className="neem-hero-btn neem-hero-btn-outline"
            >
              Explore Practice Areas
            </Link>
          </div>

          <div className="neem-hero-trust">
            <ShieldCheck size={36} />
            <span>
              Professional. Practical. Client Focused.
            </span>
          </div>
        </motion.div>

        {/* RIGHT PORTRAIT */}
        <motion.div
          className="neem-hero-visual"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="neem-portrait-frame">

            <div className="neem-portrait-label">
              
            </div>

            <div className="neem-portrait-image-wrap">
              <img
                src="/adv-shobha.png"
                alt="Adv. Shobha H.K., Practicing Advocate"
                className="neem-portrait-image"
                fetchPriority="high"
              />
            </div>

          </div>

          <div className="neem-experience-card">
            <div className="neem-experience-icon">
              <Award size={38} />
            </div>
            <div>
              <strong>25+</strong>
              <span>Years of Experience</span>
            </div>
          </div>

          <div className="neem-portrait-caption">
            <span />
            ADV. SHOBHA H.K.
          </div>
        </motion.div>

      </div>

      {/* BOTTOM HIGHLIGHTS */}
      <div className="neem-hero-highlights">
        <div className="neem-highlights-container container">

          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div className="neem-highlight-item" key={item.title}>
                <div className="neem-highlight-icon">
                  <Icon size={32} />
                </div>

                <div className="neem-highlight-text">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </div>
            );
          })}

        </div>
      </div>

    </section>
  );
}
