import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowRight, Star, FileText, Download, Eye, Search, Filter, CheckCircle2, Sparkles, Users, Clock, X } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const templates = [
  {
    id: "university-assignment",
    title: "University Assignment",
    titleBn: "বিশ্ববিদ্যালয় অ্যাসাইনমেন্ট",
    category: "Academic",
    description: "Structured templates for academic papers, research proposals, and university coursework with proper citation formats.",
    popular: true,
    downloads: "2,547",
    rating: 4.9,
    features: ["APA/MLA formatting", "Reference section", "Abstract template"],
  },
  {
    id: "youtube-script",
    title: "YouTube Script",
    titleBn: "ইউটিউব স্ক্রিপ্ট",
    category: "Content",
    description: "Professional video scripts in Bangla & English with hooks, timestamps, and call-to-action sections.",
    popular: true,
    downloads: "3,182",
    rating: 4.8,
    features: ["Hook templates", "Timestamp markers", "CTA sections"],
  },
  {
    id: "news-article",
    title: "News Article",
    titleBn: "সংবাদ প্রতিবেদন",
    category: "Journalism",
    description: "Professional news and feature article formats following journalistic standards and inverted pyramid structure.",
    popular: false,
    downloads: "1,234",
    rating: 4.7,
    features: ["Inverted pyramid", "Quote blocks", "Byline format"],
  },
  {
    id: "facebook-post",
    title: "Facebook Post",
    titleBn: "ফেসবুক পোস্ট",
    category: "Social",
    description: "Engaging social media posts optimized for maximum reach, engagement, and viral potential on Facebook.",
    popular: false,
    downloads: "4,891",
    rating: 4.6,
    features: ["Engagement hooks", "Hashtag strategy", "Image captions"],
  },
  {
    id: "product-review",
    title: "Product Review",
    titleBn: "প্রোডাক্ট রিভিউ",
    category: "Marketing",
    description: "Comprehensive review templates for affiliates, bloggers, and e-commerce with pros/cons sections.",
    popular: true,
    downloads: "1,923",
    rating: 4.8,
    features: ["Pros/Cons layout", "Rating system", "Affiliate CTAs"],
  },
  {
    id: "professional-email",
    title: "Professional Email",
    titleBn: "পেশাদার ইমেইল",
    category: "Business",
    description: "Formal email templates for workplace communication, client correspondence, and business proposals.",
    popular: false,
    downloads: "2,367",
    rating: 4.7,
    features: ["Subject lines", "Follow-up templates", "Signature blocks"],
  },
  {
    id: "cover-letter",
    title: "Cover Letter",
    titleBn: "কভার লেটার",
    category: "Career",
    description: "Professional cover letters tailored for job applications across different industries and experience levels.",
    popular: true,
    downloads: "5,234",
    rating: 4.9,
    features: ["Industry-specific", "ATS-friendly", "Skills highlight"],
  },
  {
    id: "blog-post",
    title: "Blog Post",
    titleBn: "ব্লগ পোস্ট",
    category: "Content",
    description: "SEO-optimized blog post structures with headings, meta descriptions, and internal linking strategies.",
    popular: true,
    downloads: "3,782",
    rating: 4.8,
    features: ["SEO structure", "Meta templates", "Image ALT guides"],
  },
  {
    id: "social-media-bio",
    title: "Social Media Bio",
    titleBn: "সোশ্যাল মিডিয়া বায়ো",
    category: "Social",
    description: "Catchy bios for Instagram, LinkedIn, Twitter, and other platforms to boost your personal brand.",
    popular: false,
    downloads: "2,156",
    rating: 4.5,
    features: ["Platform-specific", "Emoji guides", "Link optimization"],
  },
  {
    id: "resume-cv",
    title: "Resume / CV",
    titleBn: "জীবনবৃত্তান্ত",
    category: "Career",
    description: "Modern, ATS-friendly resume templates designed to get past automated screening systems.",
    popular: true,
    downloads: "6,891",
    rating: 4.9,
    features: ["ATS-optimized", "Multiple formats", "Skills sections"],
  },
  {
    id: "business-proposal",
    title: "Business Proposal",
    titleBn: "ব্যবসায়িক প্রস্তাব",
    category: "Business",
    description: "Professional proposal templates for pitching services, partnerships, and business opportunities.",
    popular: false,
    downloads: "1,456",
    rating: 4.7,
    features: ["Executive summary", "Pricing tables", "Terms sections"],
  },
  {
    id: "press-release",
    title: "Press Release",
    titleBn: "প্রেস রিলিজ",
    category: "Journalism",
    description: "Standard press release format for announcements, product launches, and company news.",
    popular: false,
    downloads: "987",
    rating: 4.6,
    features: ["AP style", "Boilerplate", "Contact section"],
  },
];

const categories = ["All", "Academic", "Content", "Business", "Social", "Career", "Marketing", "Journalism"];

const stats = [
  { icon: Download, value: "35,000+", label: "Templates Downloaded" },
  { icon: Users, value: "12,000+", label: "Active Users" },
  { icon: Star, value: "4.8", label: "Average Rating" },
  { icon: Clock, value: "2 min", label: "Avg. Setup Time" },
];

const Templates = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewTemplate, setPreviewTemplate] = useState<typeof templates[0] | null>(null);

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesCategory = selectedCategory === "All" || template.category === selectedCategory;
      const matchesSearch = 
        template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.titleBn.includes(searchQuery) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Free Writing Templates - LekhoPro",
    "description": "Download free professional writing templates in Bangla and English. Academic papers, blog posts, resumes, cover letters, and more.",
    "url": "https://writebd.com/templates",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": templates.map((template, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "CreativeWork",
          "name": template.title,
          "description": template.description,
          "inLanguage": ["en", "bn"],
        }
      }))
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://writebd.com" },
        { "@type": "ListItem", "position": 2, "name": "Templates", "item": "https://writebd.com/templates" }
      ]
    }
  };

  return (
    <>
      <Helmet>
        <title>Free Writing Templates in Bangla & English | LekhoPro - WriteBD</title>
        <meta 
          name="description" 
          content="Download 35+ free professional writing templates. Academic papers, blog posts, resumes, cover letters, YouTube scripts & more in Bangla and English. AI-powered customization available." 
        />
        <meta name="keywords" content="writing templates, bangla templates, english templates, resume template, cover letter template, blog post template, academic writing template, bangladesh, free templates, AI writing" />
        <link rel="canonical" href="https://writebd.com/templates" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Free Writing Templates in Bangla & English | LekhoPro" />
        <meta property="og:description" content="Download 35+ free professional writing templates. Academic papers, resumes, cover letters, YouTube scripts & more." />
        <meta property="og:url" content="https://writebd.com/templates" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_BD" />
        <meta property="og:locale:alternate" content="bn_BD" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free Writing Templates in Bangla & English | LekhoPro" />
        <meta name="twitter:description" content="Download 35+ free professional writing templates for all your writing needs." />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-24 pb-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="container mx-auto px-4 mb-8">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li>/</li>
              <li className="text-foreground font-medium" aria-current="page">Templates</li>
            </ol>
          </nav>

          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <header className="text-center mb-12 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                35+ Professional Templates
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
                Ready-to-Use Writing{" "}
                <span className="gradient-text">Templates</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Start with professionally crafted templates in Bangla & English. 
                Perfect for students, professionals, content creators, and businesses in Bangladesh.
              </p>
            </header>

            {/* Stats Section */}
            <section aria-label="Template statistics" className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12 max-w-4xl mx-auto animate-fade-up-delay-1">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-xl bg-card border border-border">
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </section>

            {/* Search and Filter */}
            <section aria-label="Search and filter templates" className="max-w-4xl mx-auto mb-12 space-y-6 animate-fade-up-delay-2">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search templates by name, category, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg rounded-xl"
                  aria-label="Search templates"
                />
              </div>
              
              <div className="flex flex-wrap justify-center gap-2 md:gap-3">
                <span className="flex items-center gap-2 text-sm text-muted-foreground mr-2">
                  <Filter className="w-4 h-4" />
                  Filter:
                </span>
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={category === selectedCategory ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="rounded-full"
                    aria-pressed={category === selectedCategory}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </section>

            {/* Results Count */}
            <p className="text-center text-muted-foreground mb-8">
              Showing <strong className="text-foreground">{filteredTemplates.length}</strong> templates
              {selectedCategory !== "All" && <> in <strong className="text-foreground">{selectedCategory}</strong></>}
              {searchQuery && <> matching "<strong className="text-foreground">{searchQuery}</strong>"</>}
            </p>

            {/* Templates Grid */}
            <section aria-label="Templates list">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {filteredTemplates.map((template, index) => (
                  <article
                    key={template.id}
                    className="group relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-elevated"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {template.popular && (
                      <div className="absolute -top-2 -right-2 flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full shadow-lg">
                        <Star className="w-3 h-3 fill-current" />
                        Popular
                      </div>
                    )}
                    
                    <div className="flex items-start justify-between mb-4">
                      <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                        {template.category}
                      </span>
                      <div className="flex items-center gap-3 text-muted-foreground text-xs">
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-primary text-primary" />
                          {template.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="w-3 h-3" />
                          {template.downloads}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <FileText className="w-10 h-10 text-primary/60" aria-hidden="true" />
                    </div>
                    
                    <h2 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {template.title}
                    </h2>
                    <p className="text-sm text-primary/70 mb-2 font-medium">{template.titleBn}</p>
                    
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {template.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-1 mb-4" aria-label="Template features">
                      {template.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1" 
                        aria-label={`Preview ${template.title} template`}
                        onClick={() => setPreviewTemplate(template)}
                      >
                        <Eye className="w-4 h-4 mr-1" aria-hidden="true" />
                        Preview
                      </Button>
                      <Link to="/editor" className="flex-1">
                        <Button size="sm" className="w-full" aria-label={`Use ${template.title} template`}>
                          Use Template
                          <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
                        </Button>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* No Results */}
              {filteredTemplates.length === 0 && (
                <div className="text-center py-16">
                  <FileText className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No templates found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search or filter criteria
                  </p>
                  <Button variant="outline" onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </section>

            {/* Benefits Section */}
            <section aria-labelledby="benefits-heading" className="mt-20 max-w-5xl mx-auto">
              <h2 id="benefits-heading" className="text-3xl font-bold text-center mb-12">
                Why Use Our <span className="gradient-text">Templates</span>?
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <article className="text-center p-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Save Hours of Work</h3>
                  <p className="text-muted-foreground text-sm">
                    Skip the blank page. Start with proven structures that work for Bangladeshi audiences.
                  </p>
                </article>
                <article className="text-center p-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">AI Enhancement</h3>
                  <p className="text-muted-foreground text-sm">
                    Use our AI editor to customize and improve templates instantly in Bangla or English.
                  </p>
                </article>
                <article className="text-center p-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Professional Quality</h3>
                  <p className="text-muted-foreground text-sm">
                    Templates designed by experts following industry standards and best practices.
                  </p>
                </article>
              </div>
            </section>

            {/* FAQ Section for SEO */}
            <section aria-labelledby="faq-heading" className="mt-20 max-w-3xl mx-auto">
              <h2 id="faq-heading" className="text-3xl font-bold text-center mb-12">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h2>
              <div className="space-y-6">
                <article className="p-6 rounded-xl bg-card border border-border">
                  <h3 className="font-semibold text-lg mb-2">Are these templates free to use?</h3>
                  <p className="text-muted-foreground">
                    Yes! All templates on LekhoPro are completely free to download and use. 
                    You can customize them with our AI editor for even better results.
                  </p>
                </article>
                <article className="p-6 rounded-xl bg-card border border-border">
                  <h3 className="font-semibold text-lg mb-2">Can I use templates in Bangla?</h3>
                  <p className="text-muted-foreground">
                    Absolutely! Our platform fully supports both Bangla and English. 
                    All templates come with bilingual options and our AI can generate content in either language.
                  </p>
                </article>
                <article className="p-6 rounded-xl bg-card border border-border">
                  <h3 className="font-semibold text-lg mb-2">How do I customize a template?</h3>
                  <p className="text-muted-foreground">
                    Simply click "Use Template" on any template, and it will open in our AI editor. 
                    You can then modify the content, change the tone, or let our AI enhance it automatically.
                  </p>
                </article>
              </div>
            </section>

            {/* CTA Section */}
            <section aria-labelledby="cta-heading" className="text-center mt-20 p-8 md:p-12 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-border">
              <h2 id="cta-heading" className="text-2xl md:text-3xl font-bold mb-4">
                Can't Find What You Need?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                Use our AI Editor to create completely custom content from scratch in seconds. 
                Just describe what you need in Bangla or English.
              </p>
              <Link to="/editor">
                <Button size="lg" className="text-lg px-8">
                  Try AI Editor Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </section>
          </div>
        </main>

        <Footer />
      </div>

      {/* Template Preview Modal */}
      <Dialog open={!!previewTemplate} onOpenChange={(open) => !open && setPreviewTemplate(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {previewTemplate && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    {previewTemplate.category}
                  </span>
                  {previewTemplate.popular && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                      <Star className="w-3 h-3 fill-current" />
                      Popular
                    </span>
                  )}
                </div>
                <DialogTitle className="text-2xl">{previewTemplate.title}</DialogTitle>
                <p className="text-primary/70 font-medium">{previewTemplate.titleBn}</p>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Stats */}
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-medium text-foreground">{previewTemplate.rating}</span> rating
                  </span>
                  <span className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span className="font-medium text-foreground">{previewTemplate.downloads}</span> downloads
                  </span>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-2">Description</h3>
                  <p className="text-muted-foreground">{previewTemplate.description}</p>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3">Features Included</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {previewTemplate.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sample Preview */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3">Template Preview</h3>
                  <div className="bg-muted/50 border border-border rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <FileText className="w-8 h-8 text-primary/60" />
                      <div>
                        <p className="font-medium text-foreground">{previewTemplate.title}</p>
                        <p className="text-xs text-muted-foreground">Ready to customize with AI</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-muted rounded w-full" />
                      <div className="h-3 bg-muted rounded w-5/6" />
                      <div className="h-3 bg-muted rounded w-4/6" />
                      <div className="h-3 bg-muted rounded w-full mt-4" />
                      <div className="h-3 bg-muted rounded w-3/4" />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button variant="outline" className="flex-1" onClick={() => setPreviewTemplate(null)}>
                    Close
                  </Button>
                  <Link to="/editor" className="flex-1">
                    <Button className="w-full">
                      Use This Template
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Templates;