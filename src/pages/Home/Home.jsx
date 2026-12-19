import Hero from "../../components/Hero/Hero";

import PracticeAreas from "../../components/PracticeAreas/PracticeAreas";


import About from "../../HomeComp/About/About";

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
      
      
    </>
  );
}
