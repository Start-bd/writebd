import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ToolsSection from "@/components/ToolsSection";
import TemplatesSection from "@/components/TemplatesSection";
import StatsSection from "@/components/StatsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ToolsSection />
        <StatsSection />
        <TemplatesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
