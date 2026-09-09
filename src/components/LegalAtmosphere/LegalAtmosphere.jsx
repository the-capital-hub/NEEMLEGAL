import { motion } from "framer-motion";
import "./LegalAtmosphere.css";

export default function LegalAtmosphere() {
  return (
    <div className="legal-atmosphere" aria-hidden="true">
      <motion.div className="legal-atmosphere-chakra" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: "linear" }}>
        <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="7"/>{Array.from({ length: 24 }).map((_, i) => <line key={i} x1="50" y1="7" x2="50" y2="20" transform={`rotate(${i * 15} 50 50)`}/>)} </svg>
      </motion.div>
      <motion.div className="legal-atmosphere-scales" animate={{ y: [0, -8, 0], rotate: [-1, 1, -1] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
        <svg viewBox="0 0 220 150"><path d="M110 18v92M62 43h96M42 44l-20 44h40l-20-44zm136 0-20 44h40l-20-44z"/><path d="M110 18l-10 12h20l-10-12zM72 88h-20M148 88h20M76 110h68"/></svg>
      </motion.div>
      <motion.div className="legal-atmosphere-courthouse" animate={{ y: [0, -5, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}>
        <svg viewBox="0 0 240 150"><path d="M20 125h200M32 112h176M45 105V65h150v40M35 65h170l-85-42zM62 70v35M91 70v35M120 70v35M149 70v35M178 70v35"/><path d="M120 23v18M112 33h16"/></svg>
      </motion.div>
      <div className="legal-atmosphere-document"><span>§</span><i>LAW / INDIA</i><b>NEEM LEGAL</b></div>
      <div className="legal-atmosphere-word">न्याय</div>
      <div className="legal-atmosphere-caption">INDIAN LAW · BENGALURU</div>
      <div className="legal-atmosphere-dots"/>
    </div>
  );
}
