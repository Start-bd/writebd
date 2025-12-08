import { Button } from "@/components/ui/button";
import { Pen, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Pen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Write<span className="text-primary">BD</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#tools" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Tools
            </a>
            <a href="#templates" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Templates
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Pricing
            </a>
            <a href="#blog" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Blog
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button variant="hero" size="sm" asChild>
              <Link to="/editor">Start Writing Free</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-up">
            <nav className="flex flex-col gap-3">
              <a href="#tools" className="py-2 text-muted-foreground hover:text-primary transition-colors font-medium">
                Tools
              </a>
              <a href="#templates" className="py-2 text-muted-foreground hover:text-primary transition-colors font-medium">
                Templates
              </a>
              <a href="#pricing" className="py-2 text-muted-foreground hover:text-primary transition-colors font-medium">
                Pricing
              </a>
              <a href="#blog" className="py-2 text-muted-foreground hover:text-primary transition-colors font-medium">
                Blog
              </a>
              <div className="flex flex-col gap-2 pt-3 border-t border-border/50">
                <Button variant="ghost" className="justify-center">
                  Log in
                </Button>
                <Button variant="hero" className="justify-center">
                  Start Writing Free
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
