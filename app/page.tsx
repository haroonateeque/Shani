import Hero from "@/components/Hero";
import MetricStrip from "@/components/MetricStrip";
import About from "@/components/About";
import WorkGrid from "@/components/WorkGrid";
import EvidenceGallery from "@/components/EvidenceGallery";
import ServicesSection from "@/components/ServicesSection";
import AuditTool from "@/components/AuditTool";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import BookCta from "@/components/BookCta";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <MetricStrip />
      <About />
      <WorkGrid />
      <EvidenceGallery />
      <ServicesSection />
      <AuditTool />
      <Pricing />
      <Faq />
      <BookCta />
    </main>
  );
}
