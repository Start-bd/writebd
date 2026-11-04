import { Link } from "react-router-dom";
import { 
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
  Youtube
} from "lucide-react";

const tools = [
  {
    icon: FileText,
    title: "Blog Writer",
    description: "SEO-optimized blogs",
    color: "bg-primary/10 text-primary",
    href: "/tools/blog-writer",
  },
  {
    icon: GraduationCap,
    title: "Essay Writer",
    description: "Academic essays",
    color: "bg-accent/20 text-accent",
    href: "/tools/essay-writer",
  },
  {
    icon: BookOpen,
    title: "Assignment Helper",
    description: "University tasks",
    color: "bg-green-100 text-green-600",
    href: "/tools/assignment-helper",
  },
  {
    icon: Feather,
    title: "Story Writer",
    description: "Creative stories",
    color: "bg-purple-100 text-purple-600",
    href: "/tools/story-writer",
  },
  {
    icon: Mail,
    title: "Email Writer",
    description: "Professional emails",
    color: "bg-orange-100 text-orange-600",
    href: "/tools/email-writer",
  },
  {
    icon: Briefcase,
    title: "CV & Resume",
    description: "Job applications",
    color: "bg-pink-100 text-pink-600",
    href: "/tools/cv-resume",
  },
  {
    icon: MessageSquare,
    title: "Social Captions",
    description: "FB, Insta posts",
    color: "bg-cyan-100 text-cyan-600",
    href: "/tools/social-captions",
  },
  {
    icon: Languages,
    title: "Translator",
    description: "Bangla ↔ English",
    color: "bg-amber-100 text-amber-600",
    href: "/tools/translator",
  },
  {
    icon: CheckCircle,
    title: "Grammar Check",
    description: "Error-free writing",
    color: "bg-emerald-100 text-emerald-600",
    href: "/tools/grammar-checker",
  },
  {
    icon: Newspaper,
    title: "Article Writer",
    description: "News & features",
    color: "bg-indigo-100 text-indigo-600",
    href: "/tools/article-writer",
  },
  {
    icon: Heading,
    title: "Headline Generator",
    description: "Catchy headlines",
    color: "bg-rose-100 text-rose-600",
    href: "/tools/headline-generator",
  },
  {
    icon: Tags,
    title: "Meta Description",
    description: "SEO meta tags",
    color: "bg-sky-100 text-sky-600",
    href: "/tools/meta-description",
  },
  {
    icon: Sparkles,
    title: "Blog Ideas",
    description: "Content inspiration",
    color: "bg-violet-100 text-violet-600",
    href: "/tools/blog-ideas",
  },
  {
    icon: Instagram,
    title: "Instagram Captions",
    description: "Engaging captions",
    color: "bg-fuchsia-100 text-fuchsia-600",
    href: "/tools/instagram-captions",
  },
  {
    icon: Youtube,
    title: "YouTube Script",
    description: "Video scripts",
    color: "bg-red-100 text-red-600",
    href: "/tools/youtube-script",
  },
];

const ToolsSection = () => {
  return (
    <section id="tools" className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Which <span className="gradient-text">AI Writing Tools</span> Can You Use?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            WriteBD includes 16 tools — blog writer, essay writer, resume builder, grammar checker, translator, and more. Pick a tool below, choose Bangla or English, and start creating in under a minute.
          </p>
        </div>

        {/* Horizontal Scrolling Tools */}
        <div className="relative">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            {tools.map((tool, index) => (
              <Link
                key={index}
                to={tool.href}
                className="flex-shrink-0 snap-start group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-40 md:w-48 p-5 rounded-xl bg-card border border-border card-elevated group-hover:border-primary/50 transition-all duration-300">
                  <div className={`w-12 h-12 rounded-lg ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <tool.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{tool.title}</h3>
                  <p className="text-sm text-muted-foreground">{tool.description}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Scroll Hint */}
          <div className="absolute right-0 top-0 bottom-4 w-20 bg-gradient-to-l from-background to-transparent pointer-events-none md:hidden" />
        </div>

        {/* Scroll Indicator */}
        <p className="text-center text-sm text-muted-foreground mt-4 md:hidden">
          ← Swipe to explore more tools →
        </p>
      </div>
    </section>
  );
};

export default ToolsSection;
