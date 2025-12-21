import { Button } from "@/components/ui/button";
import { Pen, Menu, X, ChevronDown, PenLine, BookOpen, GraduationCap, FileUser, SpellCheck, FileText, Newspaper, Lightbulb, Search, Briefcase, LogOut, User, History, Folder, Stamp, Heading, Tags, Sparkles, Instagram, Youtube } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const toolsMenu = [
  { label: "Blog Writer", labelBn: "ব্লগ রাইটার", href: "/tools/blog-writer", icon: PenLine },
  { label: "Essay Writer", labelBn: "প্রবন্ধ লেখক", href: "/tools/essay-writer", icon: BookOpen },
  { label: "Assignment Helper", labelBn: "অ্যাসাইনমেন্ট হেল্পার", href: "/tools/assignment-helper", icon: GraduationCap },
  { label: "CV & Resume", labelBn: "সিভি ও রেজিউমে", href: "/tools/cv-resume", icon: FileUser },
  { label: "Grammar Checker", labelBn: "ব্যাকরণ পরীক্ষক", href: "/tools/grammar-checker", icon: SpellCheck },
  { label: "Government Letters", labelBn: "সরকারি পত্র", href: "/tools/government-letters", icon: Stamp },
  { label: "Headline Generator", labelBn: "শিরোনাম জেনারেটর", href: "/tools/headline-generator", icon: Heading },
  { label: "Meta Description", labelBn: "মেটা বিবরণ", href: "/tools/meta-description", icon: Tags },
  { label: "Blog Ideas", labelBn: "ব্লগ আইডিয়া", href: "/tools/blog-ideas", icon: Sparkles },
  { label: "Instagram Captions", labelBn: "ইনস্টাগ্রাম ক্যাপশন", href: "/tools/instagram-captions", icon: Instagram },
  { label: "YouTube Script", labelBn: "ইউটিউব স্ক্রিপ্ট", href: "/tools/youtube-script", icon: Youtube },
];

const resourcesMenu = [
  { label: "Templates", labelBn: "টেমপ্লেট", href: "/resources/templates", icon: FileText },
  { label: "Blog", labelBn: "ব্লগ", href: "/resources/blog", icon: Newspaper },
  { label: "Writing Tips", labelBn: "লেখার টিপস", href: "/resources/writing-tips", icon: Lightbulb },
  { label: "SEO Guide", labelBn: "SEO গাইড", href: "/resources/seo-guide", icon: Search },
  { label: "Freelancing BD", labelBn: "ফ্রিল্যান্সিং BD", href: "/resources/freelancing-bd", icon: Briefcase },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut, loading } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Pen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Write<span className="text-primary">BD</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors font-medium">
                Tools
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 max-h-80 overflow-y-auto">
                <DropdownMenuItem asChild>
                  <Link to="/tools" className="flex items-center gap-3 cursor-pointer font-medium text-primary">
                    <Search className="w-4 h-4" />
                    View All Tools
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {toolsMenu.map((tool) => (
                  <DropdownMenuItem key={tool.href} asChild>
                    <Link to={tool.href} className="flex items-center gap-3 cursor-pointer">
                      <tool.icon className="w-4 h-4 text-primary" />
                      <div>
                        <div className="font-medium">{tool.label}</div>
                        <div className="text-xs text-muted-foreground">{tool.labelBn}</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors font-medium">
                Resources
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {resourcesMenu.map((resource) => (
                  <DropdownMenuItem key={resource.href} asChild>
                    <Link to={resource.href} className="flex items-center gap-3 cursor-pointer">
                      <resource.icon className="w-4 h-4 text-primary" />
                      <div>
                        <div className="font-medium">{resource.label}</div>
                        <div className="text-xs text-muted-foreground">{resource.labelBn}</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link to="/pricing" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Pricing
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {loading ? (
              <div className="w-20 h-9 bg-muted animate-pulse rounded-md" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <User className="w-4 h-4" />
                    {user.email?.split('@')[0]}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className="text-muted-foreground text-sm">
                    {user.email}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/my-documents" className="cursor-pointer">
                      <Folder className="w-4 h-4 mr-2" />
                      My Documents
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard" className="cursor-pointer">
                      <History className="w-4 h-4 mr-2" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" size="sm" asChild>
                <Link to="/auth">Log in</Link>
              </Button>
            )}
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
              {/* Tools Submenu */}
              <div className="py-2">
                <span className="text-muted-foreground font-medium mb-2 block">Tools</span>
                <div className="pl-4 space-y-2">
                  {toolsMenu.map((tool) => (
                    <Link
                      key={tool.href}
                      to={tool.href}
                      className="flex items-center gap-3 py-1 text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <tool.icon className="w-4 h-4 text-primary" />
                      <span>{tool.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
              {/* Resources Submenu */}
              <div className="py-2">
                <span className="text-muted-foreground font-medium mb-2 block">Resources</span>
                <div className="pl-4 space-y-2">
                  {resourcesMenu.map((resource) => (
                    <Link
                      key={resource.href}
                      to={resource.href}
                      className="flex items-center gap-3 py-1 text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <resource.icon className="w-4 h-4 text-primary" />
                      <span>{resource.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <Link 
                to="/pricing" 
                className="py-2 text-muted-foreground hover:text-primary transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Pricing
              </Link>
              <div className="flex flex-col gap-2 pt-3 border-t border-border/50">
                {user ? (
                  <>
                    <div className="text-sm text-muted-foreground px-4 py-2">
                      Signed in as {user.email}
                    </div>
                    <Button variant="ghost" className="justify-center" asChild>
                      <Link to="/my-documents" onClick={() => setIsMenuOpen(false)}>
                        <Folder className="w-4 h-4 mr-2" />
                        My Documents
                      </Link>
                    </Button>
                    <Button variant="ghost" className="justify-center" asChild>
                      <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                        <History className="w-4 h-4 mr-2" />
                        Dashboard
                      </Link>
                    </Button>
                    <Button variant="ghost" className="justify-center" onClick={handleSignOut}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <Button variant="ghost" className="justify-center" asChild>
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)}>Log in</Link>
                  </Button>
                )}
                <Button variant="hero" className="justify-center" asChild>
                  <Link to="/editor" onClick={() => setIsMenuOpen(false)}>Start Writing Free</Link>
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
