import { Zap, Languages, Search, FileText, Palette, CheckCircle } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Generate 1000 words in under 60 seconds"
  },
  {
    icon: Languages,
    title: "Bilingual Excellence",
    description: "Perfect Bangla and English content"
  },
  {
    icon: Search,
    title: "SEO Optimized",
    description: "Built-in optimization for Google rankings"
  },
  {
    icon: FileText,
    title: "Multiple Formats",
    description: "Blogs, social posts, emails, ads, and more"
  },
  {
    icon: Palette,
    title: "Cost Effective",
    description: "10x cheaper than hiring writers"
  },
  {
    icon: CheckCircle,
    title: "Always Available",
    description: "24/7 access, no holidays, no sick days"
  }
];

const SolutionSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Meet Your <span className="gradient-text">AI Writing Assistant</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            WriteBD combines cutting-edge artificial intelligence with deep understanding of Bangla language and culture. 
            Whether you're a blogger, student, entrepreneur, or marketer - we help you create professional content in minutes, not hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
