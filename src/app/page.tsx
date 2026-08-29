import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { TrustStrip } from '../components/TrustStrip';
import { WhatWeDo } from '../components/WhatWeDo';
import { AutomationShowcase } from '../components/AutomationShowcase';
import { RoiCalculator } from '../components/RoiCalculator';
import { SolutionsGrid } from '../components/SolutionsGrid';
import { HowWeWork } from '../components/HowWeWork';
import { WhyPrismLab } from '../components/WhyPrismLab';
import { BeforeAfterInteractive } from '../components/BeforeAfterInteractive';
import { InteractiveAuditor } from '../components/InteractiveAuditor';
import { IntelligenceStack } from '../components/IntelligenceStack';
import { AboutPrismLab } from '../components/AboutPrismLab';
import { CtaSection } from '../components/CtaSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#FAF9FE] text-[#0F172A] flex flex-col font-sans selection:bg-violet-500/20 selection:text-violet-900">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Trust / Value Strip */}
        <TrustStrip />

        {/* 3. What Prism Lab Does */}
        <WhatWeDo />

        {/* 4. Automation Showcase (Interactive Workflow Visualization) */}
        <AutomationShowcase />

        {/* 5. Economic Impact & ROI Model */}
        <RoiCalculator />

        {/* 6. Solutions Grid */}
        <SolutionsGrid />

        {/* 7. How We Work (Process Timeline) */}
        <HowWeWork />

        {/* 8. Why Prism Lab (Differentiators) */}
        <WhyPrismLab />

        {/* 9. Mini Concept & Before / After Interactive Transformer */}
        <BeforeAfterInteractive />

        {/* 10. Interactive Workflow Architect & Blueprints */}
        <InteractiveAuditor />

        {/* 11. The Prism Lab Intelligence Stack */}
        <IntelligenceStack />

        {/* 12. About Prism Lab */}
        <AboutPrismLab />

        {/* 13. Call To Action Banner */}
        <CtaSection />

        {/* 14. Direct Inquiries & Contact Form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
