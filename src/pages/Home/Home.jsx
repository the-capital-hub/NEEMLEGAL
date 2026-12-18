import Hero from "../../components/Hero/Hero";
import Trust from "../../components/Trust/Trust";
import Introduction from "../../components/Introduction/Introduction";
import PracticeAreas from "../../components/PracticeAreas/PracticeAreas";
import WhyNeemLegal from "../../components/WhyNyvora/WhyNyvora";
import HowWeWork from "../../components/HowWeWork/HowWeWork";
import Signature from "../../components/Signature/Signature";
import Attorneys from "../../components/Attorneys/Attorneys";
import CTA from "../../components/CTA/CTA";
import About from "../../HomeComp/About/About";
import PracticeAreasPage from "../PracticeAreas/PracticeAreas";
import WhyChooseUs from "../../HomeComp/WhyChooseUs/WhyChooseUs";
import Achievements from "../../HomeComp/Achievements/Achievements";
import OfficeGallery from "../../HomeComp/OfficeGallery/OfficeGallery";
import WorkingProcess from "../../HomeComp/WorkingProcess/WorkingProcess";
import ContactSection from "../../HomeComp/ContactSection/ContactSection";
export default function Home() {
  return (
    <>
      <Hero />
      <About/>
      <PracticeAreas compact  />
      <WhyChooseUs/>
      <Achievements/>
      <OfficeGallery/>
      <WorkingProcess />
      <ContactSection/>
      
      
      {/* <Trust />
      <Introduction />
      
      <WhyNeemLegal />
      <HowWeWork />
      <Signature />
      <Attorneys compact />
      <CTA /> */}
    </>
  );
}
