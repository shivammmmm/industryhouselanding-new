import React, { useRef } from "react";

import HeroSection from "./component/landing/HeroSection";
import ProblemSection from "./component/landing/ProblemSection";
import SolutionSection from "./component/landing/SolutionSection";
import SilverPlanSection from "./component/landing/SilverPlanSection";
import AudienceSection from "./component/landing/AudienceSection";
import SocialProofSection from "./component/landing/SocialProofSection";
// import CountdownSection from "./component/landing/CountdownSection";
import RegistrationForm from "./component/landing/RegistrationForm";
import FAQSection from "./component/landing/FAQSection";
import FinalCTASection from "./component/landing/FinalCTASection";
import Footer from "./component/landing/Footer";

export default function App() {
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      <HeroSection onGetAccess={scrollToForm} />
      <ProblemSection />
      <SolutionSection />
      <SilverPlanSection onGetAccess={scrollToForm} />
      <AudienceSection />
      <SocialProofSection />
      {/* <CountdownSection onGetAccess={scrollToForm} /> */}
      <RegistrationForm formRef={formRef} />
      <FAQSection />
      <FinalCTASection onGetAccess={scrollToForm} />
      <Footer />
    </div>
  );
}
