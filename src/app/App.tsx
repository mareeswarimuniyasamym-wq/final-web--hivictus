import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { WhatWeDoSection } from "./components/WhatWeDoSection";
import { EcosystemSection } from "./components/EcosystemSection";
import { AIFeaturesSection } from "./components/AIFeaturesSection";
import { WhyHivictusSection } from "./components/WhyHivictusSection";
import { VisionMissionSection } from "./components/VisionMissionSection";
import { WorkflowSection } from "./components/WorkflowSection";
import { BlogSection } from "./components/BlogSection";
import { CTASection } from "./components/CTASection";
import { ContactSection } from "./components/ContactSection";
import { FooterSection } from "./components/FooterSection";

export default function App() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif", background: "#F8FAFC" }}>
      <HeroSection />
      <AboutSection />
      <WhatWeDoSection />
      <EcosystemSection />
      <AIFeaturesSection />
      <WhyHivictusSection />
      <VisionMissionSection />
      <WorkflowSection />
      <BlogSection />
      <CTASection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}
