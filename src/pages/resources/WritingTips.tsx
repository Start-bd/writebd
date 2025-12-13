import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, CheckCircle, BookOpen, PenTool, Target, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const tips = [
  {
    icon: Target,
    title: "Know Your Audience",
    titleBn: "আপনার পাঠক চিনুন",
    description: "Understand who you're writing for. Bangla readers have different preferences than English readers.",
    tips: [
      "Research your target demographic",
      "Use appropriate tone and vocabulary",
      "Consider cultural context",
      "Match content to reading level",
    ],
  },
  {
    icon: PenTool,
    title: "Structure Your Content",
    titleBn: "কন্টেন্ট গঠন করুন",
    description: "Well-structured content is easier to read and keeps readers engaged longer.",
    tips: [
      "Use clear headings and subheadings",
      "Keep paragraphs short (3-4 sentences)",
      "Use bullet points for lists",
      "Include a strong introduction and conclusion",
    ],
  },
  {
    icon: Zap,
    title: "Write Compelling Headlines",
    titleBn: "আকর্ষণীয় শিরোনাম লিখুন",
    description: "Your headline is the first thing readers see. Make it count.",
    tips: [
      "Use numbers when possible",
      "Create curiosity or urgency",
      "Include keywords naturally",
      "Keep it under 60 characters for SEO",
    ],
  },
  {
    icon: BookOpen,
    title: "Master Bangla Grammar",
    titleBn: "বাংলা ব্যাকরণ আয়ত্ত করুন",
    description: "Proper grammar builds credibility and makes your content professional.",
    tips: [
      "Review common spelling errors",
      "Use proper punctuation",
      "Avoid mixing Banglish unnecessarily",
      "Read quality Bangla publications",
    ],
  },
  {
    icon: Lightbulb,
    title: "Use AI Wisely",
    titleBn: "AI বুদ্ধিমত্তার সাথে ব্যবহার করুন",
    description: "AI tools can help, but human touch makes content authentic.",
    tips: [
      "Use AI for first drafts",
      "Always edit and personalize",
      "Add your unique voice",
      "Fact-check AI-generated content",
    ],
  },
  {
    icon: CheckCircle,
    title: "Edit Ruthlessly",
    titleBn: "কঠোরভাবে সম্পাদনা করুন",
    description: "Great writing is rewriting. Always review and refine your work.",
    tips: [
      "Take breaks before editing",
      "Read aloud to catch errors",
      "Cut unnecessary words",
      "Get feedback from others",
    ],
  },
];

const quickTips = [
  "Write every day, even if just for 15 minutes",
  "Read widely in both Bangla and English",
  "Keep a vocabulary notebook",
  "Study successful writers in your niche",
  "Use active voice whenever possible",
  "Break long sentences into shorter ones",
  "Always proofread before publishing",
  "Use transitions to connect ideas",
];

const WritingTips = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Writing Tips for Bangla and English Content - লেখার টিপস",
    "description": "Master the art of writing with essential tips for Bangla and English content creation. Learn audience targeting, content structuring, headline writing, and AI-assisted writing techniques.",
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
      "@id": "https://writebd.com/resources/writing-tips"
    },
    "articleSection": "Writing Resources",
    "keywords": ["writing tips", "bangla writing", "content creation", "SEO writing", "grammar tips", "লেখার টিপস"]
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://writebd.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Resources",
        "item": "https://writebd.com/resources"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Writing Tips",
        "item": "https://writebd.com/resources/writing-tips"
      }
    ]
  };

  const howToData = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Improve Your Writing Skills",
    "description": "A step-by-step guide to becoming a better writer in Bangla and English",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Research",
        "text": "Research your topic thoroughly before writing"
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Outline",
        "text": "Create a clear outline for your content"
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Draft",
        "text": "Write your first draft without worrying about perfection"
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Edit",
        "text": "Review and refine your work ruthlessly"
      },
      {
        "@type": "HowToStep",
        "position": 5,
        "name": "Publish",
        "text": "Finalize and publish your polished content"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Writing Tips for Bangla & English Content | লেখার টিপস - WriteBD</title>
        <meta name="description" content="Master writing with essential tips for Bangla and English content. Learn audience targeting, content structuring, headline writing, grammar mastery, and AI-assisted writing techniques." />
        <meta name="keywords" content="writing tips, bangla writing tips, english writing, content creation, SEO writing, grammar tips, headline writing, লেখার টিপস, বাংলা লেখা, কন্টেন্ট রাইটিং" />
        <link rel="canonical" href="https://writebd.com/resources/writing-tips" />
        
        <meta property="og:title" content="Writing Tips for Bangla & English Content | WriteBD" />
        <meta property="og:description" content="Master the art of writing with essential tips for Bangla and English content creation. Improve your writing skills today." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://writebd.com/resources/writing-tips" />
        <meta property="og:site_name" content="WriteBD" />
        <meta property="og:locale" content="en_BD" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Writing Tips for Bangla & English Content | WriteBD" />
        <meta name="twitter:description" content="Master the art of writing with essential tips for Bangla and English content creation." />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(howToData)}
        </script>
      </Helmet>

      <Header />
      
      <main className="pt-24 pb-16" role="main" aria-label="Writing tips and techniques">
        <article className="container mx-auto px-4" itemScope itemType="https://schema.org/Article">
          {/* Hero Section */}
          <header className="text-center mb-16">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li>/</li>
                <li><Link to="/resources/blog" className="hover:text-primary transition-colors">Resources</Link></li>
                <li>/</li>
                <li className="text-foreground" aria-current="page">Writing Tips</li>
              </ol>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" itemProp="headline">
              Writing <span className="gradient-text">Tips</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" itemProp="description">
              লেখার টিপস এবং কৌশল | Essential tips to improve your Bangla and English writing skills.
            </p>
          </header>

          {/* Quick Tips Banner */}
          <aside className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 mb-16 border border-border" aria-label="Quick writing tips">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" aria-hidden="true" />
              Quick Tips | দ্রুত টিপস
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3" role="list">
              {quickTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-sm text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main Tips Grid */}
          <section className="max-w-6xl mx-auto mb-16" aria-labelledby="main-tips-heading">
            <h2 id="main-tips-heading" className="sr-only">Essential Writing Tips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" itemProp="articleBody">
              {tips.map((tip, index) => (
                <article
                  key={index}
                  className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
                  itemScope
                  itemType="https://schema.org/HowToTip"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4" aria-hidden="true">
                    <tip.icon className="w-6 h-6 text-primary" />
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors" itemProp="name">
                    {tip.title}
                  </h3>
                  <p className="text-sm text-primary/70 mb-3" lang="bn">{tip.titleBn}</p>
                  
                  <p className="text-muted-foreground text-sm mb-4" itemProp="text">{tip.description}</p>
                  
                  <ul className="space-y-2" role="list">
                    {tip.tips.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary/60 mt-0.5 shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Writing Process Section */}
          <section className="max-w-4xl mx-auto mb-16" aria-labelledby="writing-process-heading">
            <h2 id="writing-process-heading" className="text-2xl font-bold text-center mb-8">
              The Writing Process | <span lang="bn">লেখার প্রক্রিয়া</span>
            </h2>
            <ol className="flex flex-col md:flex-row items-center justify-between gap-4" role="list" aria-label="Writing process steps">
              {["Research", "Outline", "Draft", "Edit", "Publish"].map((step, index) => (
                <li key={index} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold" aria-label={`Step ${index + 1}`}>
                      {index + 1}
                    </div>
                    <span className="mt-2 font-medium">{step}</span>
                  </div>
                  {index < 4 && (
                    <ArrowRight className="w-6 h-6 text-muted-foreground mx-4 hidden md:block" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </section>

          {/* CTA Section */}
          <section className="text-center p-8 rounded-2xl bg-card border border-border" aria-labelledby="cta-heading">
            <h2 id="cta-heading" className="text-2xl font-bold mb-3">Ready to Start Writing?</h2>
            <p className="text-muted-foreground mb-6">
              Put these tips into practice with our AI-powered writing tools.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/editor" aria-label="Try our AI writing editor">
                <Button size="lg">
                  Try AI Editor
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/resources/templates" aria-label="Browse writing templates">
                <Button variant="outline" size="lg">
                  Browse Templates
                </Button>
              </Link>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default WritingTips;
