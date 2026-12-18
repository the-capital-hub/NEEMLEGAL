import { motion } from "framer-motion";
import "./Trust.css";
const data = [
  ["12", "Areas of Practice"],
  ["01", "Advocate"],
  ["BLR", "Bengaluru, Karnataka"],
  ["24/7", "Enquiry via Contact"],
];
export default function Trust() {
  return (
    <section className="trust">
      <div className="container trust-grid">
        {data.map(([n, l], i) => (
          <motion.div
            className="trust-item"
            key={l}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <div className="trust-number">
              <span>{n}</span>
            </div>
            <div className="trust-line" />
            <span className="trust-label">{l}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
