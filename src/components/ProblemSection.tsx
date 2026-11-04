import { Clock, Brain, Globe, TrendingUp, CalendarDays, Wallet } from "lucide-react";

const problems = [
  {
    icon: Brain,
    title: "Writer's Block",
    description: "Ideas just won't flow when you need them most"
  },
  {
    icon: Clock,
    title: "Time Pressure",
    description: "Deadlines approaching with no content ready"
  },
  {
    icon: Globe,
    title: "Language Barriers",
    description: "Need quality content in both Bangla and English"
  },
  {
    icon: TrendingUp,
    title: "SEO Confusion",
    description: "Don't know how to rank on Google"
  },
  {
    icon: CalendarDays,
    title: "Consistency Issues",
    description: "Struggle to publish regularly"
  },
  {
    icon: Wallet,
    title: "High Costs",
    description: "Professional writers are expensive"
  }
];

const ProblemSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Tired of Staring at a <span className="gradient-text">Blank Screen?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Yes — slow writing, weak Bangla phrasing, and missed deadlines are the challenges nearly every Bangladeshi creator faces. WriteBD solves them: describe what you need in Bangla or English and get a polished draft in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-destructive/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                <problem.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{problem.title}</h3>
              <p className="text-muted-foreground text-sm">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
