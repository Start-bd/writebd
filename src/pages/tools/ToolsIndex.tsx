import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MetaTags from "@/components/SEO/MetaTags";
import { ToolStructuredData, BreadcrumbStructuredData } from "@/components/SEO/StructuredData";
import {
  Search,
  FileText,
  GraduationCap,
  BookOpen,
  Mail,
  Briefcase,
  MessageSquare,
  Languages,
  CheckCircle,
  Feather,
  Newspaper,
  Heading,
  Tags,
  Sparkles,
  Instagram,
  Youtube,
  Stamp,
  PenLine,
} from "lucide-react";

interface Tool {
  icon: React.ElementType;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  color: string;
  href: string;
  category: "writing" | "seo" | "social";
}

const tools: Tool[] = [
  // Writing Tools
  {
    icon: PenLine,
    title: "Blog Writer",
    titleBn: "ব্লগ রাইটার",
    description: "SEO-optimized blog posts",
    descriptionBn: "SEO-অপ্টিমাইজড ব্লগ পোস্ট",
    color: "bg-primary/10 text-primary",
    href: "/tools/blog-writer",
    category: "writing",
  },
  {
    icon: BookOpen,
    title: "Essay Writer",
    titleBn: "প্রবন্ধ লেখক",
    description: "Academic essays & papers",
    descriptionBn: "একাডেমিক প্রবন্ধ ও পেপার",
    color: "bg-accent/20 text-accent",
    href: "/tools/essay-writer",
    category: "writing",
  },
  {
    icon: GraduationCap,
    title: "Assignment Helper",
    titleBn: "অ্যাসাইনমেন্ট হেল্পার",
    description: "University assignments",
    descriptionBn: "বিশ্ববিদ্যালয় অ্যাসাইনমেন্ট",
    color: "bg-green-100 text-green-600",
    href: "/tools/assignment-helper",
    category: "writing",
  },
  {
    icon: Feather,
    title: "Story Writer",
    titleBn: "গল্প লেখক",
    description: "Creative stories & fiction",
    descriptionBn: "সৃজনশীল গল্প ও কল্পকাহিনী",
    color: "bg-purple-100 text-purple-600",
    href: "/tools/story-writer",
    category: "writing",
  },
  {
    icon: Mail,
    title: "Email Writer",
    titleBn: "ইমেইল রাইটার",
    description: "Professional emails",
    descriptionBn: "পেশাদার ইমেইল",
    color: "bg-orange-100 text-orange-600",
    href: "/tools/email-writer",
    category: "writing",
  },
  {
    icon: Briefcase,
    title: "CV & Resume",
    titleBn: "সিভি ও রেজিউমে",
    description: "Job applications",
    descriptionBn: "চাকরির আবেদন",
    color: "bg-pink-100 text-pink-600",
    href: "/tools/cv-resume",
    category: "writing",
  },
  {
    icon: Languages,
    title: "Translator",
    titleBn: "অনুবাদক",
    description: "Bangla ↔ English",
    descriptionBn: "বাংলা ↔ ইংরেজি",
    color: "bg-amber-100 text-amber-600",
    href: "/tools/translator",
    category: "writing",
  },
  {
    icon: CheckCircle,
    title: "Grammar Checker",
    titleBn: "ব্যাকরণ পরীক্ষক",
    description: "Error-free writing",
    descriptionBn: "ত্রুটিমুক্ত লেখা",
    color: "bg-emerald-100 text-emerald-600",
    href: "/tools/grammar-checker",
    category: "writing",
  },
  {
    icon: Newspaper,
    title: "Article Writer",
    titleBn: "প্রবন্ধ রাইটার",
    description: "News & feature articles",
    descriptionBn: "সংবাদ ও ফিচার প্রবন্ধ",
    color: "bg-indigo-100 text-indigo-600",
    href: "/tools/article-writer",
    category: "writing",
  },
  {
    icon: Stamp,
    title: "Government Letters",
    titleBn: "সরকারি পত্র",
    description: "Official applications",
    descriptionBn: "সরকারি আবেদন",
    color: "bg-slate-100 text-slate-600",
    href: "/tools/government-letters",
    category: "writing",
  },
  // SEO Tools
  {
    icon: Heading,
    title: "Headline Generator",
    titleBn: "শিরোনাম জেনারেটর",
    description: "Catchy headlines & titles",
    descriptionBn: "আকর্ষণীয় শিরোনাম ও টাইটেল",
    color: "bg-rose-100 text-rose-600",
    href: "/tools/headline-generator",
    category: "seo",
  },
  {
    icon: Tags,
    title: "Meta Description",
    titleBn: "মেটা বিবরণ",
    description: "SEO meta descriptions",
    descriptionBn: "SEO মেটা বিবরণ",
    color: "bg-sky-100 text-sky-600",
    href: "/tools/meta-description",
    category: "seo",
  },
  {
    icon: Sparkles,
    title: "Blog Ideas",
    titleBn: "ব্লগ আইডিয়া",
    description: "Content inspiration",
    descriptionBn: "কন্টেন্ট অনুপ্রেরণা",
    color: "bg-violet-100 text-violet-600",
    href: "/tools/blog-ideas",
    category: "seo",
  },
  // Social Media Tools
  {
    icon: MessageSquare,
    title: "Social Captions",
    titleBn: "সোশ্যাল ক্যাপশন",
    description: "Facebook & social posts",
    descriptionBn: "ফেসবুক ও সোশ্যাল পোস্ট",
    color: "bg-cyan-100 text-cyan-600",
    href: "/tools/social-captions",
    category: "social",
  },
  {
    icon: Instagram,
    title: "Instagram Captions",
    titleBn: "ইনস্টাগ্রাম ক্যাপশন",
    description: "Engaging IG captions",
    descriptionBn: "আকর্ষণীয় ইনস্টা ক্যাপশন",
    color: "bg-fuchsia-100 text-fuchsia-600",
    href: "/tools/instagram-captions",
    category: "social",
  },
  {
    icon: Youtube,
    title: "YouTube Script",
    titleBn: "ইউটিউব স্ক্রিপ্ট",
    description: "Video scripts & outlines",
    descriptionBn: "ভিডিও স্ক্রিপ্ট ও আউটলাইন",
    color: "bg-red-100 text-red-600",
    href: "/tools/youtube-script",
    category: "social",
  },
];

const categories = [
  { id: "all", label: "All Tools", labelBn: "সব টুলস", count: tools.length },
  { id: "writing", label: "Writing", labelBn: "লেখালেখি", count: tools.filter(t => t.category === "writing").length },
  { id: "seo", label: "SEO", labelBn: "এসইও", count: tools.filter(t => t.category === "seo").length },
  { id: "social", label: "Social Media", labelBn: "সোশ্যাল মিডিয়া", count: tools.filter(t => t.category === "social").length },
];

const ToolsIndex = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTools = useMemo(() => {
    return tools.filter(tool => {
      const matchesSearch = searchQuery === "" || 
        tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.titleBn.includes(searchQuery) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = activeCategory === "all" || tool.category === activeCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "writing": return "Writing";
      case "seo": return "SEO";
      case "social": return "Social Media";
      default: return category;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* SEO */}
      <MetaTags
        title="AI Writing Tools"
        titleBn="AI লেখার টুলস"
        description="Explore 16+ free AI writing tools for blogs, essays, social media, SEO, and more. Create professional content in Bangla and English."
        descriptionBn="ব্লগ, প্রবন্ধ, সোশ্যাল মিডিয়া, SEO এবং আরও অনেক কিছুর জন্য ১৬+ বিনামূল্যে AI লেখার টুলস অন্বেষণ করুন।"
        keywords="AI writing tools, blog writer, essay writer, SEO tools, social media captions, WriteBD, Bangladesh"
        canonical="/tools"
      />
      <ToolStructuredData
        name="WriteBD AI Writing Tools"
        description="Collection of 16+ AI-powered writing tools for content creation in Bangla and English"
        url="/tools"
        applicationCategory="AI Writing Tool Suite"
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "/" },
          { name: "Tools", url: "/tools" },
        ]}
      />

      <Header />

      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-foreground" aria-current="page">Tools</li>
            </ol>
          </nav>
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              AI Writing <span className="gradient-text">Tools</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Discover our collection of 16+ AI-powered tools to help you write faster and smarter in Bangla and English.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-md mx-auto mb-8">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={activeCategory === cat.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat.id)}
                  className="gap-2"
                >
                  {cat.label}
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    activeCategory === cat.id 
                      ? "bg-primary-foreground/20" 
                      : "bg-muted"
                  }`}>
                    {cat.count}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          {/* Tools Grid */}
          {filteredTools.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredTools.map((tool) => (
                <Link
                  key={tool.href}
                  to={tool.href}
                  className="group p-5 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-lg ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <tool.icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {tool.title}
                    </h3>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground uppercase tracking-wide">
                      {getCategoryLabel(tool.category)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{tool.description}</p>
                  <p className="text-xs text-muted-foreground/70">{tool.titleBn}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No tools found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter to find what you're looking for.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-16 text-center p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-border">
            <h2 className="text-2xl font-bold mb-3">Ready to start writing?</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              All tools are free to use. Pick any tool above and create professional content in seconds.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/editor">Open Editor</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ToolsIndex;