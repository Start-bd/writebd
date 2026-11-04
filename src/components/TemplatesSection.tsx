import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

const templates = [
  {
    title: "University Assignment",
    category: "Academic",
    description: "Structured templates for academic papers and research",
    popular: true,
  },
  {
    title: "YouTube Script",
    category: "Content",
    description: "Bangla & English scripts for video creators",
    popular: true,
  },
  {
    title: "News Article",
    category: "Journalism",
    description: "Professional news and feature article formats",
    popular: false,
  },
  {
    title: "Facebook Post",
    category: "Social",
    description: "Engaging posts for maximum reach and engagement",
    popular: false,
  },
  {
    title: "Product Review",
    category: "Marketing",
    description: "Detailed review templates for affiliates & bloggers",
    popular: true,
  },
  {
    title: "Professional Email",
    category: "Business",
    description: "Formal email templates for workplace communication",
    popular: false,
  },
];

const TemplatesSection = () => {
  return (
    <section id="templates" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need a Faster Start? Use <span className="gradient-text">Ready Templates</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every WriteBD plan includes professionally crafted templates for blogs, resumes, emails, and social posts. Pick one, fill in your details, let the AI polish it, and export in minutes.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {templates.map((template, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-xl bg-card border border-border card-elevated hover:border-primary/50 transition-all duration-300"
            >
              {template.popular && (
                <div className="absolute -top-2 -right-2 flex items-center gap-1 px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  <Star className="w-3 h-3 fill-current" />
                  Popular
                </div>
              )}
              
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                  {template.category}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {template.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-4">
                {template.description}
              </p>
              
              <Link to="/editor">
                <Button variant="ghost" size="sm" className="group/btn p-0 h-auto text-primary hover:text-primary/80">
                  Use Template
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-10">
          <Link to="/resources/templates">
            <Button variant="outline" size="lg">
              View All Templates
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TemplatesSection;
