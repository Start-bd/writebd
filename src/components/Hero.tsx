import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Users, FileText, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-1.5s' }} />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-primary/20 mb-8 animate-fade-up">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-secondary-foreground">
              Bangladesh's #1 AI Writing Platform
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-up-delay-1">
            Write Faster, Smarter, Better in{" "}
            <span className="gradient-text">Bangla & English</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up-delay-2">
            Generate blogs, articles, social media posts, and marketing copy in seconds with advanced AI technology. 
            Perfect for students, creators & businesses.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 animate-fade-up-delay-3">
            <Button variant="hero" size="xl" className="w-full sm:w-auto group" asChild>
              <Link to="/editor">
                <Zap className="w-5 h-5" />
                Start Writing for Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" className="w-full sm:w-auto" asChild>
              <Link to="/tools">Explore AI Tools</Link>
            </Button>
          </div>

          {/* Quick Links - SEO Internal Links */}
          <nav className="flex flex-wrap items-center justify-center gap-3 mb-8 animate-fade-up-delay-3" aria-label="Quick access to popular tools">
            <span className="text-sm text-muted-foreground">Popular:</span>
            <Link to="/tools/blog-writer" className="text-sm text-primary hover:underline">Blog Writer</Link>
            <span className="text-muted-foreground">•</span>
            <Link to="/tools/essay-writer" className="text-sm text-primary hover:underline">Essay Writer</Link>
            <span className="text-muted-foreground">•</span>
            <Link to="/tools/cv-resume" className="text-sm text-primary hover:underline">Resume Builder</Link>
            <span className="text-muted-foreground">•</span>
            <Link to="/resources/templates" className="text-sm text-primary hover:underline">Templates</Link>
          </nav>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-up-delay-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span><strong className="text-foreground">50,000+</strong> Content Creators</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              <span><strong className="text-foreground">1M+</strong> Content Pieces</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              <span><strong className="text-foreground">Bangla & English</strong></span>
            </div>
          </div>
        </div>

        {/* Preview Card */}
        <div className="mt-16 max-w-5xl mx-auto animate-fade-up-delay-3">
          <div className="relative rounded-2xl overflow-hidden glass-card p-1 glow-effect">
            <div className="bg-card rounded-xl p-6 md:p-8">
              {/* Editor Preview */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-4 text-sm text-muted-foreground">AI Writing Editor</span>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-4 bg-muted rounded w-full" />
                <div className="h-4 bg-muted rounded w-5/6" />
                <div className="h-4 bg-primary/20 rounded w-2/3 animate-pulse" />
              </div>
              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Words: 156 | Tone: Professional</span>
                <div className="flex gap-2">
                  <div className="px-3 py-1.5 bg-secondary rounded-md text-xs font-medium text-secondary-foreground">Copy</div>
                  <div className="px-3 py-1.5 bg-primary rounded-md text-xs font-medium text-primary-foreground">Export PDF</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
