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
      <HeroSection />

      <FoundingPhilosophy />

      {/* <MergedAboutUs/> */}

      <FastFacts />
      <RootedInJapan />
      <Mission />
      <OurStrategy />
      {/* <StrategyCards/> */}
      <InsightLedStrategy />
      <CaseStudy />
      <Form />
      <Footer />
    </div>
  );
}

// import { useRef, useEffect, useState } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import Image from "next/image";

// import HeroSection from "@/pages/_homepage/HeroSection";
// import FoundingPhilosophy from "./_homepage/FoundingPhilosophy";
// import FastFacts from "./_homepage/merged-about-us/FastFacts";
// import RootedInJapan from "./_homepage/merged-about-us/RootedInJapan";
// import Mission from "./_homepage/merged-about-us/Mission";
// import OurStrategy from "./_homepage/merged-about-us/OurStrategy";
// import InsightLedStrategy from "./_homepage/merged-about-us/InsightLedStrategy";
// import CaseStudy from "./_homepage/merged-about-us/CaseStudy";
// import Form from "./_homepage/merged-about-us/Form";
// import Footer from "@/components/Footer";

// export default function Home() {
//   const heroRef = useRef(null);
//   const philosophyRef = useRef(null);
//   const [positions, setPositions] = useState(null);

//   const { scrollYProgress } = useScroll();

//   useEffect(() => {
//     const updatePositions = () => {
//       if (heroRef.current && philosophyRef.current) {
//         const heroRect = heroRef.current.getBoundingClientRect();
//         const philoRect = philosophyRef.current.getBoundingClientRect();

//         const heroX = heroRect.left + heroRect.width / 2;
//         const heroY = heroRect.top + window.scrollY + heroRect.height / 2;

//         const philoX = philoRect.left + philoRect.width / 2;
//         const philoY = philoRect.top + window.scrollY + philoRect.height / 2;

//         setPositions({ heroX, heroY, philoX, philoY });
//       }
//     };

//     updatePositions();
//     window.addEventListener("resize", updatePositions);
//     window.addEventListener("scroll", updatePositions);

//     return () => {
//       window.removeEventListener("resize", updatePositions);
//       window.removeEventListener("scroll", updatePositions);
//     };
//   }, []);

//   if (!positions) {
//     return (
//       <div>
//         <div ref={heroRef}>
//           <HeroSection />
//         </div>
//         <div ref={philosophyRef}>
//           <FoundingPhilosophy />
//         </div>
//       </div>
//     );
//   }

//   const x = useTransform(scrollYProgress, [0, 0.4], [positions.heroX, positions.philoX]);
//   const y = useTransform(scrollYProgress, [0, 0.4], [positions.heroY, positions.philoY]);

//   return (
//     <div className="relative flex flex-col">
//       {/* Floating animated icon */}
//       <motion.div
//         style={{
//           x,
//           y,
//           position: "absolute",
//           zIndex: 40,
//           translateX: "-50%",
//           translateY: "-50%",
//         }}
//       >
//         <Image
//           src="/assets/logo-icon.png"
//           alt="Infinity Icon"
//           width={80}
//           height={80}
//         />
//       </motion.div>

//       <div ref={heroRef}>
//         <HeroSection />
//       </div>

//       <div ref={philosophyRef}>
//         <FoundingPhilosophy />
//       </div>

//       <FastFacts />
//       <RootedInJapan />
//       <Mission />
//       <OurStrategy />
//       <InsightLedStrategy />
//       <CaseStudy />
//       <Form />
//       <Footer />
//     </div>
//   );
// }
