import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, CheckCircle, BookOpen, PenTool, Target, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const tips = [
  {
    icon: Target,
    title: "Know Your Audience",
    titleBn: "আপনার পাঠক চিনুন",
    description: "Understand who you're writing for. Bangla readers have different preferences than English readers.",
    tips: [
      "Research your target demographic",
      "Use appropriate tone and vocabulary",
      "Consider cultural context",
      "Match content to reading level",
    ],
  },
  {
    icon: PenTool,
    title: "Structure Your Content",
    titleBn: "কন্টেন্ট গঠন করুন",
    description: "Well-structured content is easier to read and keeps readers engaged longer.",
    tips: [
      "Use clear headings and subheadings",
      "Keep paragraphs short (3-4 sentences)",
      "Use bullet points for lists",
      "Include a strong introduction and conclusion",
    ],
  },
  {
    icon: Zap,
    title: "Write Compelling Headlines",
    titleBn: "আকর্ষণীয় শিরোনাম লিখুন",
    description: "Your headline is the first thing readers see. Make it count.",
    tips: [
      "Use numbers when possible",
      "Create curiosity or urgency",
      "Include keywords naturally",
      "Keep it under 60 characters for SEO",
    ],
  },
  {
    icon: BookOpen,
    title: "Master Bangla Grammar",
    titleBn: "বাংলা ব্যাকরণ আয়ত্ত করুন",
    description: "Proper grammar builds credibility and makes your content professional.",
    tips: [
      "Review common spelling errors",
      "Use proper punctuation",
      "Avoid mixing Banglish unnecessarily",
      "Read quality Bangla publications",
    ],
  },
  {
    icon: Lightbulb,
    title: "Use AI Wisely",
    titleBn: "AI বুদ্ধিমত্তার সাথে ব্যবহার করুন",
    description: "AI tools can help, but human touch makes content authentic.",
    tips: [
      "Use AI for first drafts",
      "Always edit and personalize",
      "Add your unique voice",
      "Fact-check AI-generated content",
    ],
  },
  {
    icon: CheckCircle,
    title: "Edit Ruthlessly",
    titleBn: "কঠোরভাবে সম্পাদনা করুন",
    description: "Great writing is rewriting. Always review and refine your work.",
    tips: [
      "Take breaks before editing",
      "Read aloud to catch errors",
      "Cut unnecessary words",
      "Get feedback from others",
    ],
  },
];

const quickTips = [
  "Write every day, even if just for 15 minutes",
  "Read widely in both Bangla and English",
  "Keep a vocabulary notebook",
  "Study successful writers in your niche",
  "Use active voice whenever possible",
  "Break long sentences into shorter ones",
  "Always proofread before publishing",
  "Use transitions to connect ideas",
];

const WritingTips = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Writing <span className="gradient-text">Tips</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              লেখার টিপস এবং কৌশল | Essential tips to improve your Bangla and English writing skills.
            </p>
          </div>

          {/* Quick Tips Banner */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 mb-16 border border-border">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Quick Tips | দ্রুত টিপস
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {quickTips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Main Tips Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
            {tips.map((tip, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <tip.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                  {tip.title}
                </h3>
                <p className="text-sm text-primary/70 mb-3">{tip.titleBn}</p>
                
                <p className="text-muted-foreground text-sm mb-4">{tip.description}</p>
                
                <ul className="space-y-2">
                  {tip.tips.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary/60 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Writing Process Section */}
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="text-2xl font-bold text-center mb-8">
              The Writing Process | লেখার প্রক্রিয়া
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {["Research", "Outline", "Draft", "Edit", "Publish"].map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <span className="mt-2 font-medium">{step}</span>
                  </div>
                  {index < 4 && (
                    <ArrowRight className="w-6 h-6 text-muted-foreground mx-4 hidden md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center p-8 rounded-2xl bg-card border border-border">
            <h2 className="text-2xl font-bold mb-3">Ready to Start Writing?</h2>
            <p className="text-muted-foreground mb-6">
              Put these tips into practice with our AI-powered writing tools.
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
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default WritingTips;
