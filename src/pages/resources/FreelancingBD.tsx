import { Button } from "@/components/ui/button";
import { ArrowRight, DollarSign, Globe, Users, Briefcase, TrendingUp, Award, CheckCircle, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const platforms = [
  {
    name: "Fiverr",
    description: "Best for beginners. Create gigs and let clients find you.",
    earnings: "$5 - $500+/project",
    difficulty: "Easy",
  },
  {
    name: "Upwork",
    description: "Largest freelancing platform. Bid on projects worldwide.",
    earnings: "$10 - $100+/hour",
    difficulty: "Medium",
  },
  {
    name: "Freelancer.com",
    description: "Wide variety of projects. Good for writers starting out.",
    earnings: "$5 - $50+/hour",
    difficulty: "Medium",
  },
  {
    name: "Contently",
    description: "Premium platform for experienced content writers.",
    earnings: "$100 - $1000+/article",
    difficulty: "Hard",
  },
];

const writingNiches = [
  {
    title: "Blog Writing",
    titleBn: "ব্লগ রাইটিং",
    demand: "High",
    avgRate: "৳500-2000/article",
    description: "Write blog posts for businesses and individuals",
  },
  {
    title: "Copywriting",
    titleBn: "কপিরাইটিং",
    demand: "Very High",
    avgRate: "৳1000-5000/project",
    description: "Write sales copy, ads, and marketing content",
  },
  {
    title: "SEO Content",
    titleBn: "SEO কন্টেন্ট",
    demand: "High",
    avgRate: "৳800-3000/article",
    description: "Write search engine optimized articles",
  },
  {
    title: "Technical Writing",
    titleBn: "টেকনিক্যাল রাইটিং",
    demand: "Medium",
    avgRate: "৳1500-5000/document",
    description: "Create documentation, guides, and manuals",
  },
  {
    title: "Social Media",
    titleBn: "সোশ্যাল মিডিয়া",
    demand: "Very High",
    avgRate: "৳5000-20000/month",
    description: "Manage social media content and engagement",
  },
  {
    title: "Script Writing",
    titleBn: "স্ক্রিপ্ট রাইটিং",
    demand: "High",
    avgRate: "৳1000-5000/script",
    description: "Write scripts for YouTube and video content",
  },
];

const steps = [
  {
    step: 1,
    title: "Build Your Skills",
    titleBn: "দক্ষতা তৈরি করুন",
    description: "Master writing in both Bangla and English. Learn SEO basics and content marketing.",
  },
  {
    step: 2,
    title: "Create a Portfolio",
    titleBn: "পোর্টফোলিও তৈরি করুন",
    description: "Write sample articles. Start a blog or contribute to publications.",
  },
  {
    step: 3,
    title: "Set Up Profiles",
    titleBn: "প্রোফাইল সেটআপ করুন",
    description: "Create accounts on Fiverr, Upwork, and other platforms with professional profiles.",
  },
  {
    step: 4,
    title: "Start Bidding",
    titleBn: "বিড করা শুরু করুন",
    description: "Apply for projects that match your skills. Start with lower rates to build reviews.",
  },
  {
    step: 5,
    title: "Deliver Quality",
    titleBn: "মানসম্মত কাজ দিন",
    description: "Always deliver on time and exceed expectations. Ask for reviews.",
  },
  {
    step: 6,
    title: "Scale Up",
    titleBn: "স্কেল আপ করুন",
    description: "Raise rates as you get more reviews. Specialize in profitable niches.",
  },
];

const FreelancingBD = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Freelancing in Bangladesh - Complete Guide for Writers | বাংলাদেশে ফ্রিল্যান্সিং",
    "description": "Your complete guide to starting a freelance writing career in Bangladesh. Learn about top platforms, writing niches, earning potential, and step-by-step instructions.",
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
      "@id": "https://writebd.com/resources/freelancing-bd"
    },
    "articleSection": "Career Resources",
    "keywords": ["freelancing bangladesh", "freelance writing", "upwork bangladesh", "fiverr bangladesh", "ফ্রিল্যান্সিং"]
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
        "name": "Freelancing BD",
        "item": "https://writebd.com/resources/freelancing-bd"
      }
    ]
  };

  const howToData = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Start Freelancing in Bangladesh",
    "description": "A step-by-step guide to beginning your freelance writing career in Bangladesh",
    "step": steps.map((s, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": s.title,
      "text": s.description
    }))
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Freelancing BD - Complete Guide for Writers in Bangladesh | WriteBD</title>
        <meta name="description" content="Your complete guide to starting a freelance writing career in Bangladesh. Learn about top platforms like Upwork, Fiverr, writing niches, earning potential, and step-by-step instructions." />
        <meta name="keywords" content="freelancing bangladesh, freelance writing, upwork bangladesh, fiverr bangladesh, content writing jobs, remote work bangladesh, ফ্রিল্যান্সিং বাংলাদেশ, অনলাইন আয়" />
        <link rel="canonical" href="https://writebd.com/resources/freelancing-bd" />
        
        <meta property="og:title" content="Freelancing BD - Complete Guide for Writers | WriteBD" />
        <meta property="og:description" content="Start your freelance writing career in Bangladesh. Learn platforms, niches, and earning potential." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://writebd.com/resources/freelancing-bd" />
        <meta property="og:site_name" content="WriteBD" />
        <meta property="og:locale" content="en_BD" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Freelancing BD - Complete Guide for Writers | WriteBD" />
        <meta name="twitter:description" content="Start your freelance writing career in Bangladesh. Learn platforms, niches, and earning potential." />
        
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
      
      <main className="pt-24 pb-16" role="main" aria-label="Freelancing guide for Bangladesh">
        <article className="container mx-auto px-4" itemScope itemType="https://schema.org/Article">
          {/* Hero Section */}
          <header className="text-center mb-16">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li>/</li>
                <li><Link to="/resources/blog" className="hover:text-primary transition-colors">Resources</Link></li>
                <li>/</li>
                <li className="text-foreground" aria-current="page">Freelancing BD</li>
              </ol>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" itemProp="headline">
              Freelancing <span className="gradient-text">BD</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" itemProp="description">
              <span lang="bn">বাংলাদেশে ফ্রিল্যান্সিং</span> | Your complete guide to starting a freelance writing career in Bangladesh.
            </p>
          </header>

          {/* Stats Section */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16" aria-label="Bangladesh freelancing statistics">
            {[
              { icon: Users, value: "650K+", label: "Freelancers in BD" },
              { icon: DollarSign, value: "$100M+", label: "Annual Earnings" },
              { icon: Globe, value: "2nd", label: "Largest in South Asia" },
              { icon: TrendingUp, value: "25%", label: "Annual Growth" },
            ].map((stat, index) => (
              <div key={index} className="p-4 rounded-xl bg-card border border-border text-center">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" aria-hidden="true" />
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </section>

          {/* Getting Started Steps */}
          <section className="mb-16" aria-labelledby="getting-started-heading">
            <h2 id="getting-started-heading" className="text-2xl font-bold text-center mb-8">
              How to Get Started | <span lang="bn">কীভাবে শুরু করবেন</span>
            </h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto" role="list">
              {steps.map((item) => (
                <li
                  key={item.step}
                  className="relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all"
                  itemScope
                  itemType="https://schema.org/HowToStep"
                >
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm" aria-label={`Step ${item.step}`}>
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-1 mt-2" itemProp="name">{item.title}</h3>
                  <p className="text-sm text-primary/70 mb-2" lang="bn">{item.titleBn}</p>
                  <p className="text-sm text-muted-foreground" itemProp="text">{item.description}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Writing Niches */}
          <section className="mb-16" aria-labelledby="niches-heading" itemProp="articleBody">
            <h2 id="niches-heading" className="text-2xl font-bold text-center mb-8">
              Popular Writing Niches | <span lang="bn">জনপ্রিয় রাইটিং নিশ</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {writingNiches.map((niche, index) => (
                <article
                  key={index}
                  className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all"
                  itemScope
                  itemType="https://schema.org/Occupation"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold" itemProp="name">{niche.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      niche.demand === "Very High" 
                        ? "bg-green-500/20 text-green-500" 
                        : niche.demand === "High"
                        ? "bg-primary/20 text-primary"
                        : "bg-secondary text-secondary-foreground"
                    }`} aria-label={`${niche.demand} demand`}>
                      {niche.demand} Demand
                    </span>
                  </div>
                  <p className="text-sm text-primary/70 mb-2" lang="bn">{niche.titleBn}</p>
                  <p className="text-sm text-muted-foreground mb-3" itemProp="description">{niche.description}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span className="text-foreground font-medium" itemProp="estimatedSalary">{niche.avgRate}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Platforms */}
          <section className="mb-16" aria-labelledby="platforms-heading">
            <h2 id="platforms-heading" className="text-2xl font-bold text-center mb-8">
              Top Platforms | <span lang="bn">শীর্ষ প্ল্যাটফর্ম</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {platforms.map((platform, index) => (
                <article
                  key={index}
                  className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border"
                  itemScope
                  itemType="https://schema.org/WebSite"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold" itemProp="name">{platform.name}</h3>
                    <ExternalLink className="w-5 h-5 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <p className="text-muted-foreground mb-4" itemProp="description">{platform.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-muted-foreground">Earnings: </span>
                      <span className="text-primary font-medium">{platform.earnings}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      platform.difficulty === "Easy"
                        ? "bg-green-500/20 text-green-500"
                        : platform.difficulty === "Medium"
                        ? "bg-yellow-500/20 text-yellow-500"
                        : "bg-red-500/20 text-red-500"
                    }`} aria-label={`${platform.difficulty} difficulty`}>
                      {platform.difficulty}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Tips for Bangladeshi Freelancers */}
          <aside className="max-w-4xl mx-auto mb-16 p-8 rounded-2xl bg-card border border-border" aria-labelledby="tips-heading">
            <h2 id="tips-heading" className="text-2xl font-bold mb-6 text-center">
              Tips for Bangladeshi Freelancers | <span lang="bn">বাংলাদেশি ফ্রিল্যান্সারদের জন্য টিপস</span>
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4" role="list">
              {[
                "Set up Payoneer or Wise for payments",
                "Get a good internet connection",
                "Work during US/UK business hours",
                "Build long-term client relationships",
                "Join Bangladeshi freelancer communities",
                "Keep learning new skills",
                "Save for taxes and emergencies",
                "Invest in a good workspace",
              ].map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* CTA Section */}
          <section className="text-center p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-border" aria-labelledby="cta-heading">
            <Award className="w-12 h-12 text-primary mx-auto mb-4" aria-hidden="true" />
            <h2 id="cta-heading" className="text-2xl font-bold mb-3">Ready to Start Freelancing?</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Use our AI tools to create portfolio samples and deliver quality work faster.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/tools/cv-resume" aria-label="Create your CV for freelancing">
                <Button size="lg">
                  Create Your CV
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/resources/templates" aria-label="Browse writing templates">
                <Button variant="outline" size="lg">
                  Get Templates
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

export default FreelancingBD;