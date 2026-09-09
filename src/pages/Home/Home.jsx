import Hero from "../../components/Hero/Hero";
import Trust from "../../components/Trust/Trust";
import Introduction from "../../components/Introduction/Introduction";
import PracticeAreas from "../../components/PracticeAreas/PracticeAreas";
import WhyNeemLegal from "../../components/WhyNyvora/WhyNyvora";
import HowWeWork from "../../components/HowWeWork/HowWeWork";
import Signature from "../../components/Signature/Signature";
import Attorneys from "../../components/Attorneys/Attorneys";
import CTA from "../../components/CTA/CTA";
export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Introduction />
      <PracticeAreas compact />
      <WhyNeemLegal />
      <HowWeWork />
      <Signature />
      <Attorneys compact />
      <CTA />
    </>
  );
}
