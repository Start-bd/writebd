import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Briefcase, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const benefits = [
  "Competitive salary in BDT",
  "Flexible work hours",
  "Remote-first culture",
  "Health insurance",
  "Learning budget",
  "Annual retreat",
  "Stock options",
  "Paid time off",
];

const openings = [
  {
    title: "Senior Full-Stack Developer",
    department: "Engineering",
    location: "Remote (Bangladesh)",
    type: "Full-time",
    description: "Build and scale our AI writing platform using React, Node.js, and PostgreSQL.",
  },
  {
    title: "AI/ML Engineer",
    department: "Engineering",
    location: "Dhaka / Remote",
    type: "Full-time",
    description: "Develop and optimize our AI models for Bengali and English content generation.",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote (Bangladesh)",
    type: "Full-time",
    description: "Design intuitive user experiences for our growing user base.",
  },
  {
    title: "Content Marketing Manager",
    department: "Marketing",
    location: "Dhaka",
    type: "Full-time",
    description: "Lead our content strategy and grow our community of writers.",
  },
  {
    title: "Customer Success Lead",
    department: "Support",
    location: "Remote (Bangladesh)",
    type: "Full-time",
    description: "Help our users succeed and build lasting relationships.",
  },
];

const Careers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Careers at WriteBD | Join Our AI Writing Team in Bangladesh</title>
        <meta name="description" content="Join the WriteBD team! We're hiring developers, designers, and marketers. Remote-first culture, competitive salary, and stock options. Build the future of AI writing." />
        <meta name="keywords" content="WriteBD careers, AI jobs Bangladesh, tech jobs Dhaka, startup jobs Bangladesh, remote work BD" />
        <link rel="canonical" href="https://writebd.com/careers" />
        <meta property="og:title" content="Careers at WriteBD" />
        <meta property="og:description" content="Join our mission to democratize AI writing in Bangladesh. We're hiring!" />
        <meta property="og:url" content="https://writebd.com/careers" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Join the <span className="text-primary">WriteBD</span> Team
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Help us build the future of AI-powered writing in Bangladesh. 
              We're looking for passionate people to join our mission.
            </p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Work With Us?</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Open Positions</h2>
            <div className="space-y-4">
              {openings.map((job, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-2">{job.title}</h3>
                      <p className="text-muted-foreground mb-3">{job.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <Button asChild variant="outline" className="flex-shrink-0">
                      <a href={`mailto:careers@writebd.com?subject=Application: ${job.title}`}>
                        Apply Now
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* No Match Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Don't See a Perfect Match?</h2>
            <p className="text-muted-foreground mb-8">
              We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <Button asChild variant="outline" size="lg">
              <a href="mailto:careers@writebd.com">Send Your Resume</a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Careers;
