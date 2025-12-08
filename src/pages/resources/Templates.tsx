import { Button } from "@/components/ui/button";
import { ArrowRight, Star, FileText, Download, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const templates = [
  {
    title: "University Assignment",
    titleBn: "বিশ্ববিদ্যালয় অ্যাসাইনমেন্ট",
    category: "Academic",
    description: "Structured templates for academic papers and research",
    popular: true,
    downloads: "2.5K+",
  },
  {
    title: "YouTube Script",
    titleBn: "ইউটিউব স্ক্রিপ্ট",
    category: "Content",
    description: "Bangla & English scripts for video creators",
    popular: true,
    downloads: "3.1K+",
  },
  {
    title: "News Article",
    titleBn: "সংবাদ প্রতিবেদন",
    category: "Journalism",
    description: "Professional news and feature article formats",
    popular: false,
    downloads: "1.2K+",
  },
  {
    title: "Facebook Post",
    titleBn: "ফেসবুক পোস্ট",
    category: "Social",
    description: "Engaging posts for maximum reach and engagement",
    popular: false,
    downloads: "4.8K+",
  },
  {
    title: "Product Review",
    titleBn: "প্রোডাক্ট রিভিউ",
    category: "Marketing",
    description: "Detailed review templates for affiliates & bloggers",
    popular: true,
    downloads: "1.9K+",
  },
  {
    title: "Professional Email",
    titleBn: "পেশাদার ইমেইল",
    category: "Business",
    description: "Formal email templates for workplace communication",
    popular: false,
    downloads: "2.3K+",
  },
  {
    title: "Cover Letter",
    titleBn: "কভার লেটার",
    category: "Career",
    description: "Professional cover letters for job applications",
    popular: true,
    downloads: "5.2K+",
  },
  {
    title: "Blog Post",
    titleBn: "ব্লগ পোস্ট",
    category: "Content",
    description: "SEO-optimized blog post structures",
    popular: false,
    downloads: "3.7K+",
  },
  {
    title: "Social Media Bio",
    titleBn: "সোশ্যাল মিডিয়া বায়ো",
    category: "Social",
    description: "Catchy bios for Instagram, LinkedIn, and more",
    popular: false,
    downloads: "2.1K+",
  },
];

const Templates = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Ready-to-Use <span className="gradient-text">Templates</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Start with professionally crafted templates in Bangla & English. Just fill in, let AI enhance, and export.
            </p>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {["All", "Academic", "Content", "Business", "Social", "Career", "Marketing"].map((tag) => (
              <Button
                key={tag}
                variant={tag === "All" ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {tag}
              </Button>
            ))}
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {templates.map((template, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                {template.popular && (
                  <div className="absolute -top-2 -right-2 flex items-center gap-1 px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    <Star className="w-3 h-3 fill-current" />
                    Popular
                  </div>
                )}
                
                <div className="flex items-start justify-between mb-4">
                  <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    {template.category}
                  </span>
                  <div className="flex items-center gap-1 text-muted-foreground text-xs">
                    <Download className="w-3 h-3" />
                    {template.downloads}
                  </div>
                </div>
                
                <div className="mb-2">
                  <FileText className="w-10 h-10 text-primary/60 mb-3" />
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {template.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-1">{template.titleBn}</p>
                
                <p className="text-muted-foreground text-sm mb-4">
                  {template.description}
                </p>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="w-4 h-4 mr-1" />
                    Preview
                  </Button>
                  <Button size="sm" className="flex-1">
                    Use Template
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-border">
            <h2 className="text-2xl font-bold mb-3">Can't find what you need?</h2>
            <p className="text-muted-foreground mb-6">
              Use our AI Editor to create custom content from scratch in seconds.
            </p>
            <Link to="/editor">
              <Button size="lg">
                Try AI Editor
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Templates;
