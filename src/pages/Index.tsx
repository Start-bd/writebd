import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ToolsSection from "@/components/ToolsSection";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TemplatesSection from "@/components/TemplatesSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "WriteBD",
    url: "https://writebd.com",
    logo: "https://writebd.com/favicon.jpg",
    description: "Bangladesh's #1 AI-powered writing platform for students, creators & businesses.",
    foundingDate: "2024",
    founders: [
      {
        "@type": "Person",
        name: "WriteBD Team"
      }
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "BD",
      addressLocality: "Dhaka"
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "support@writebd.com",
      availableLanguage: ["English", "Bengali"]
    },
    sameAs: [
      "https://facebook.com/writebd",
      "https://twitter.com/writebd",
      "https://linkedin.com/company/writebd"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "WriteBD",
    url: "https://writebd.com",
    description: "AI-powered writing platform for Bangladesh",
    inLanguage: ["en", "bn"],
    potentialAction: {
      "@type": "SearchAction",
      target: "https://writebd.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "WriteBD",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BDT"
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "50000",
      bestRating: "5",
      worstRating: "1"
    },
    description: "AI-powered writing tool for creating blogs, essays, social media posts, and more in Bangla and English."
  };

  return (
    <>
      <Helmet>
        <title>WriteBD - AI Writing Platform Bangladesh | Bangla & English Content Generator</title>
        <meta name="description" content="Bangladesh's #1 AI writing platform. Generate blogs, articles, essays, social media posts in Bangla & English. 50,000+ creators trust WriteBD. Free to start!" />
        <meta name="keywords" content="AI writing tool Bangladesh, Bangla content generator, AI writer Bengali, blog writer BD, essay writer Bangladesh, content creation AI, বাংলা AI লেখা, কন্টেন্ট রাইটিং" />
        <link rel="canonical" href="https://writebd.com" />
        
        {/* Open Graph */}
        <meta property="og:title" content="WriteBD - AI Writing Platform for Bangladesh" />
        <meta property="og:description" content="Generate blogs, articles, social media posts in Bangla & English with AI. 50,000+ creators trust WriteBD." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://writebd.com" />
        <meta property="og:image" content="https://writebd.com/og-image.png" />
        <meta property="og:locale" content="en_BD" />
        <meta property="og:site_name" content="WriteBD" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@WriteBD" />
        <meta name="twitter:title" content="WriteBD - AI Writing Platform for Bangladesh" />
        <meta name="twitter:description" content="Generate blogs, articles, social media posts in Bangla & English with AI. Free to start!" />
        <meta name="twitter:image" content="https://writebd.com/og-image.png" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(softwareAppSchema)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <ProblemSection />
          <SolutionSection />
          <ToolsSection />
          <StatsSection />
          <TestimonialsSection />
          <TemplatesSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
