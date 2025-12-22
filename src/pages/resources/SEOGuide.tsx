import { Button } from "@/components/ui/button";
import { ArrowRight, Search, TrendingUp, Globe, Link as LinkIcon, BarChart3, FileText, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const seoTopics = [
  {
    icon: Search,
    title: "Keyword Research",
    titleBn: "কীওয়ার্ড রিসার্চ",
    description: "Find the right keywords for Bangla content that people actually search for.",
    tips: [
      "Use Google Keyword Planner with Bangla terms",
      "Check Google autocomplete for ideas",
      "Analyze competitor keywords",
      "Focus on long-tail keywords in Bangla",
      "Consider search intent",
    ],
  },
  {
    icon: FileText,
    title: "On-Page SEO",
    titleBn: "অন-পেজ SEO",
    description: "Optimize your content structure and elements for better rankings.",
    tips: [
      "Use keyword in title (first 60 chars)",
      "Write compelling meta descriptions",
      "Use H1, H2, H3 tags properly",
      "Optimize images with alt text",
      "Include internal and external links",
    ],
  },
  {
    icon: TrendingUp,
    title: "Content Quality",
    titleBn: "কন্টেন্ট কোয়ালিটি",
    description: "Create valuable content that satisfies user intent and ranks well.",
    tips: [
      "Write comprehensive, in-depth content",
      "Answer user questions directly",
      "Update content regularly",
      "Use original research and data",
      "Make content scannable",
    ],
  },
  {
    icon: Globe,
    title: "Technical SEO",
    titleBn: "টেকনিক্যাল SEO",
    description: "Ensure your website is technically optimized for search engines.",
    tips: [
      "Improve page loading speed",
      "Make site mobile-friendly",
      "Use HTTPS security",
      "Create XML sitemap",
      "Fix broken links",
    ],
  },
  {
    icon: LinkIcon,
    title: "Link Building",
    titleBn: "লিংক বিল্ডিং",
    description: "Build quality backlinks to improve domain authority.",
    tips: [
      "Guest post on relevant sites",
      "Create shareable content",
      "Reach out to influencers",
      "Get listed in directories",
      "Build relationships with other bloggers",
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics & Tracking",
    titleBn: "অ্যানালিটিক্স ও ট্র্যাকিং",
    description: "Monitor your SEO performance and make data-driven decisions.",
    tips: [
      "Set up Google Analytics",
      "Use Google Search Console",
      "Track keyword rankings",
      "Monitor bounce rate",
      "Analyze user behavior",
    ],
  },
];

const seoChecklist = [
  "Target keyword in title tag",
  "Meta description under 160 characters",
  "URL contains target keyword",
  "H1 tag includes main keyword",
  "Images have descriptive alt text",
  "Content is at least 1000+ words",
  "Internal links to related content",
  "External links to authoritative sources",
  "Mobile-friendly design",
  "Page loads in under 3 seconds",
];

const SEOGuide = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "SEO Guide for Bangla Content Writers - Complete SEO Tutorial",
    "description": "Learn how to optimize your Bangla content for search engines and drive organic traffic. Complete guide covering keyword research, on-page SEO, content quality, and link building.",
    "author": {
      "@type": "Organization",
      "name": "WriteBD",
      "url": "https://writebd.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "WriteBD",
      "url": "https://writebd.com"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://writebd.com/resources/seo-guide"
    }
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://writebd.com" },
      { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://writebd.com/resources" },
      { "@type": "ListItem", "position": 3, "name": "SEO Guide", "item": "https://writebd.com/resources/seo-guide" }
    ]
  };

  return (
    <>
      <Helmet>
        <title>SEO Guide for Bangla Content Writers | Complete SEO Tutorial - WriteBD</title>
        <meta name="description" content="Learn how to optimize your Bangla content for search engines. Complete guide covering keyword research, on-page SEO, content quality, technical SEO, and link building strategies." />
        <meta name="keywords" content="SEO guide, Bangla SEO, keyword research, on-page SEO, link building, content optimization, SEO tutorial, Bangladesh SEO, বাংলা SEO গাইড" />
        <link rel="canonical" href="https://writebd.com/resources/seo-guide" />
        
        <meta property="og:title" content="SEO Guide for Bangla Content Writers | WriteBD" />
        <meta property="og:description" content="Learn how to optimize your Bangla content for search engines. Complete SEO guide." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://writebd.com/resources/seo-guide" />
        <meta property="og:site_name" content="WriteBD" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SEO Guide for Bangla Content Writers | WriteBD" />
        <meta name="twitter:description" content="Complete SEO guide for Bangla content writers." />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbData)}
        </script>
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 text-sm text-muted-foreground">
                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li>/</li>
                <li><Link to="/resources" className="hover:text-primary transition-colors">Resources</Link></li>
                <li>/</li>
                <li className="text-foreground font-medium" aria-current="page">SEO Guide</li>
              </ol>
            </nav>
            
            {/* Hero Section */}
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                SEO <span className="gradient-text">Guide</span>
              </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              SEO গাইড | Learn how to optimize your Bangla content for search engines and drive organic traffic.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { value: "93%", label: "Online experiences start with search" },
              { value: "75%", label: "Users never scroll past page 1" },
              { value: "70%", label: "Clicks go to organic results" },
              { value: "14.6%", label: "SEO leads close rate" },
            ].map((stat, index) => (
              <div key={index} className="p-4 rounded-xl bg-card border border-border text-center">
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* SEO Topics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
            {seoTopics.map((topic, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <topic.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                  {topic.title}
                </h3>
                <p className="text-sm text-primary/70 mb-3">{topic.titleBn}</p>
                
                <p className="text-muted-foreground text-sm mb-4">{topic.description}</p>
                
                <ul className="space-y-2">
                  {topic.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary/60 mt-0.5 shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* SEO Checklist */}
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-2xl font-bold text-center mb-8">
              SEO Checklist | SEO চেকলিস্ট
            </h2>
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 border border-border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {seoChecklist.map((item, index) => (
                  <label key={index} className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-5 h-5 rounded border-2 border-primary/50 group-hover:border-primary transition-colors flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-primary opacity-0 group-hover:opacity-50 transition-opacity" />
                    </div>
                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {item}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Bangla SEO Tips */}
          <div className="max-w-4xl mx-auto mb-16 p-8 rounded-2xl bg-card border border-border">
            <h2 className="text-2xl font-bold mb-6 text-center">
              Bangla SEO Tips | বাংলা SEO টিপস
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3 text-primary">Do's ✓</h3>
                <ul className="space-y-2">
                  {[
                    "Use proper Bangla Unicode characters",
                    "Research Bangla keyword variations",
                    "Include English equivalents where relevant",
                    "Optimize for voice search in Bangla",
                    "Create location-specific content",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-destructive">Don'ts ✗</h3>
                <ul className="space-y-2">
                  {[
                    "Don't use image-based Bangla text",
                    "Avoid keyword stuffing",
                    "Don't ignore mobile optimization",
                    "Avoid duplicate content",
                    "Don't forget meta tags",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-4 h-4 text-destructive mt-0.5 shrink-0">✗</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-border">
            <h2 className="text-2xl font-bold mb-3">Create SEO-Optimized Content</h2>
            <p className="text-muted-foreground mb-6">
              Use our AI tools to generate content that's already optimized for search engines.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/tools/blog-writer">
                <Button size="lg">
                  Try Blog Writer
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/editor">
                <Button variant="outline" size="lg">
                  AI Editor
                </Button>
              </Link>
            </div>
          </div>
        </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default SEOGuide;
