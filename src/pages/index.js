import HeroSection from "@/pages/_homepage/HeroSection";
import FoundingPhilosophy from "./_homepage/FoundingPhilosophy";
import MergedAboutUs from "./_homepage/merged-about-us/index";
import Footer from "@/components/Footer";
import FastFacts from "./_homepage/merged-about-us/FastFacts";
import RootedInJapan from "./_homepage/merged-about-us/RootedInJapan";
import Mission from "./_homepage/merged-about-us/Mission";
import OurStrategy from "./_homepage/merged-about-us/OurStrategy";
import StrategyCards from "./_homepage/merged-about-us/StrategyCards";
import InsightLedStrategy from "./_homepage/merged-about-us/InsightLedStrategy";
import CaseStudy from "./_homepage/merged-about-us/CaseStudy";
import Form from "./_homepage/merged-about-us/Form";

export default function Home() {
  return (
  <div className="flex flex-col">

    <HeroSection/>

    <FoundingPhilosophy/>

    {/* <MergedAboutUs/> */}

    <FastFacts/>
        <RootedInJapan/>
        <Mission/>
        <OurStrategy/>
        {/* <StrategyCards/> */}
        <InsightLedStrategy/>
        <CaseStudy/>
        <Form/>
        <Footer/>
    
  </div>
  );
}
