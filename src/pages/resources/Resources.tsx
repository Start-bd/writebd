import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  BookOpen, 
  PenTool, 
  Search, 
  Briefcase, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const resources = [
  {
    icon: FileText,
    title: "Templates",
    titleBn: "টেমপ্লেট",
    description: "35+ ready-to-use writing templates for blogs, resumes, emails, and more in Bangla & English.",
    link: "/resources/templates",
    stats: "35+ Templates",
    color: "from-blue-500/20 to-blue-600/10",
  },
  {
    icon: BookOpen,
    title: "Blog",
    titleBn: "ব্লগ",
    description: "Tips, tutorials, and insights on AI writing, SEO, freelancing, and content creation.",
    link: "/resources/blog",
    stats: "Weekly Updates",
    color: "from-purple-500/20 to-purple-600/10",
  },
  {
    icon: PenTool,
    title: "Writing Tips",
    titleBn: "লেখার টিপস",
    description: "Essential techniques to improve your Bangla and English writing skills.",
    link: "/resources/writing-tips",
    stats: "Expert Advice",
    color: "from-green-500/20 to-green-600/10",
  },
  {
    icon: Search,
    title: "SEO Guide",
    titleBn: "SEO গাইড",
    description: "Learn how to optimize your content for search engines and drive organic traffic.",
    link: "/resources/seo-guide",
    stats: "Complete Guide",
    color: "from-orange-500/20 to-orange-600/10",
  },
  {
    icon: Briefcase,
    title: "Freelancing BD",
    titleBn: "ফ্রিল্যান্সিং",
    description: "Your complete guide to starting a freelance writing career in Bangladesh.",
    link: "/resources/freelancing-bd",
    stats: "Career Guide",
    color: "from-pink-500/20 to-pink-600/10",
  },
];

const Resources = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Resources - WriteBD",
    "description": "Free writing resources, templates, guides, and tutorials for Bangla and English content creators.",
    "url": "https://writebd.com/resources",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": resources.map((resource, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "WebPage",
          "name": resource.title,
          "description": resource.description,
          "url": `https://writebd.com${resource.link}`,
        }
      }))
    }
  };

  return (
    <>
      <Helmet>
        <title>Resources - Free Writing Guides & Templates | WriteBD</title>
        <meta 
          name="description" 
          content="Access free writing resources including 35+ templates, SEO guides, writing tips, blog tutorials, and freelancing guides for Bangla and English writers." 
        />
        <meta name="keywords" content="writing resources, free templates, SEO guide, writing tips, freelancing bangladesh, bangla writing, content creation" />
        <link rel="canonical" href="https://writebd.com/resources" />
        
        <meta property="og:title" content="Resources - Free Writing Guides & Templates | WriteBD" />
        <meta property="og:description" content="Access free writing resources including templates, guides, and tutorials for Bangla and English writers." />
        <meta property="og:url" content="https://writebd.com/resources" />
        <meta property="og:type" content="website" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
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
                <li className="text-foreground font-medium" aria-current="page">Resources</li>
              </ol>
            </nav>

            {/* Hero Section */}
            <header className="text-center mb-16 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Free Resources
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
                Writing <span className="gradient-text">Resources</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Everything you need to become a better writer. Free templates, guides, tutorials, and career resources in Bangla & English.
              </p>
            </header>

            {/* Resources Grid */}
            <section aria-label="Resource categories" className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.map((resource, index) => (
                  <Link
                    key={resource.title}
                    to={resource.link}
                    className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${resource.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    
                    <div className="relative">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <resource.icon className="w-6 h-6 text-primary" />
                        </div>
                        <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                          {resource.stats}
                        </span>
                      </div>
                      
                      <h2 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                        {resource.title}
                      </h2>
                      <p className="text-sm text-primary/70 mb-3" lang="bn">
                        {resource.titleBn}
                      </p>
                      
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {resource.description}
                      </p>
                      
                      <div className="flex items-center text-primary text-sm font-medium">
                        Explore
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* CTA Section */}
            <section className="mt-20 text-center p-8 md:p-12 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-border">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Start Writing?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Use our AI-powered tools to create professional content in minutes.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/editor">
                  <Button size="lg">
                    Try AI Editor
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link to="/resources/templates">
                  <Button variant="outline" size="lg">
                    Browse Templates
                  </Button>
                </Link>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Resources;