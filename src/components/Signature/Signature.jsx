import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Signature.css";
const rows = [
  [
    "01",
    "UNDERSTAND",
    "We understand the facts and legal concerns presented by the client.",
  ],
  ["02", "EXAMINE", "Relevant documents and records are reviewed."],
  [
    "03",
    "ANALYSE",
    "Applicable legal provisions and potential issues are analysed.",
  ],
  [
    "04",
    "ADVISE",
    "Available legal options and procedural considerations are explained.",
  ],
  [
    "05",
    "DRAFT",
    "Appropriate legal documents, notices or pleadings are prepared where required.",
  ],
  [
    "06",
    "PROCEED",
    "Further legal steps or representation may be undertaken according to the matter and instructions.",
  ],
];
export default function Signature() {
  return (
    <section className="signature">
      <div className="signature-bg">NEEM LEGAL</div>
      <div className="container signature-container">
        <motion.div
          className="signature-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="signature-label">
            <span />
            <p>Our Legal Process</p>
          </div>
          <div className="signature-heading">
            <h2>
              From concern
              <br />
              <em>to next step.</em>
            </h2>
            <div className="signature-intro">
              <span>THE PRINCIPLE</span>
              <p>
                The process is based on understanding the matter, examining
                documents, analysing legal issues, advising on options, drafting
                where required and proceeding appropriately.
              </p>
            </div>
          </div>
        </motion.div>
        <div className="signature-list">
          {rows.map(([n, t, d]) => (
            <motion.div
              className="signature-row"
              key={n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="signature-number">
                <span>{n}</span>
              </div>
              <div className="signature-title">
                <h3>{t}</h3>
              </div>
              <div className="signature-description">
                <p>{d}</p>
              </div>
              <div className="signature-arrow">↗</div>
            </motion.div>
          ))}
        </div>
        <div className="signature-footer">
          <div className="signature-footer-mark">
            <span>06</span>
            <p>Steps. One considered approach.</p>
          </div>
          <Link to="/consultation" className="signature-button">
            <span>Consultation</span>
            <b>↗</b>
          </Link>
        </div>
      </div>
    </section>
  );
}
