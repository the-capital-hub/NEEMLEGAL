import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import PracticeAreas from "./pages/PracticeAreas/PracticeAreas";

import Attorneys from "./pages/Attorneys/Attorneys";

import FAQ from "./pages/FAQ/FAQ";
import Contact from "./pages/Contact/Contact";
import Consultation from "./pages/Consultation/Consultation";
import "./App.css";
import ServiceDetail from "./pages/ServiceDetail/ServiceDetail";
function ScrollProgress() {
  return <div className="scroll-progress" aria-hidden="true" />;
}
export default function App() {
  return (
    <BrowserRouter>
      <ScrollProgress />
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/practice-areas" element={<PracticeAreas />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
      
        <Route path="/attorneys" element={<Attorneys />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/consultation" element={<Consultation />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
