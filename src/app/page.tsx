import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import AISection from "@/components/AISection";
import RequestHelpSection from "@/components/RequestHelpSection";
import FAQAccordion from "@/components/FAQAccordion";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import AIAssistantWidget from "@/components/AIAssistantWidget";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <Services />
        <HowItWorks />
        <AISection />
        <RequestHelpSection />
        <FAQAccordion />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <StickyMobileCTA />
      <AIAssistantWidget />
      {/* Bottom padding for sticky mobile CTA */}
      <div className="h-20 md:hidden" aria-hidden="true" />
    </>
  );
}
