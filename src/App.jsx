import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import LegalAtmosphere from "./components/LegalAtmosphere/LegalAtmosphere";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import PracticeAreas from "./pages/PracticeAreas/PracticeAreas";
import PracticeAreaDetails from "./pages/PracticeAreaDetails/PracticeAreaDetails";
import Attorneys from "./pages/Attorneys/Attorneys";
import AttorneyProfile from "./pages/AttorneyProfile/AttorneyProfile";
import FAQ from "./pages/FAQ/FAQ";
import Contact from "./pages/Contact/Contact";
import Consultation from "./pages/Consultation/Consultation";
import "./App.css";
function ScrollProgress() {
  return <div className="scroll-progress" aria-hidden="true" />;
}
export default function App() {
  return (
    <BrowserRouter>
      <ScrollProgress />
      <Navbar />
      <ScrollToTop />
      <LegalAtmosphere />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/practice-areas" element={<PracticeAreas />} />
        <Route path="/practice-areas/:slug" element={<PracticeAreaDetails />} />
        <Route path="/attorneys" element={<Attorneys />} />
        <Route path="/attorneys/:id" element={<AttorneyProfile />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/consultation" element={<Consultation />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
