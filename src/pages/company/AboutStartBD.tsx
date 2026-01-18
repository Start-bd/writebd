import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { 
  Rocket, 
  Globe, 
  Users, 
  Lightbulb, 
  Target, 
  Heart,
  Building2,
  MapPin,
  Mail,
  ArrowRight
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    titleBn: "উদ্ভাবন",
    description: "We constantly push boundaries to create cutting-edge solutions that empower businesses and individuals."
  },
  {
    icon: Globe,
    title: "Local Focus, Global Vision",
    titleBn: "স্থানীয় দৃষ্টি, বিশ্ব লক্ষ্য",
    description: "Rooted in Bangladesh, we build products that serve local needs while meeting international standards."
  },
  {
    icon: Users,
    title: "Community First",
    titleBn: "সম্প্রদায় প্রথম",
    description: "We believe in empowering the Bangladeshi digital ecosystem and supporting local talent."
  },
  {
    icon: Heart,
    title: "Integrity",
    titleBn: "সততা",
    description: "We operate with transparency, honesty, and ethical practices in everything we do."
  }
];

const products = [
  {
    name: "WriteBD",
    description: "AI-powered writing platform for content creation in English and Bengali",
    href: "/",
    status: "Live"
  },
  {
    name: "More Coming Soon",
    description: "Exciting new products in development to serve the Bangladesh digital market",
    href: "#",
    status: "Coming Soon"
  }
];

const AboutStartBD = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About Start BD | Parent Company of WriteBD - Bangladesh Tech Startup</title>
        <meta name="description" content="Start BD is a Bangladesh-based technology company building innovative digital products. We are the parent company of WriteBD, the AI-powered writing platform." />
        <meta name="keywords" content="Start BD, Bangladesh startup, tech company, WriteBD parent company, Dhaka technology, বাংলাদেশ স্টার্টআপ" />
        <link rel="canonical" href="https://writebd.com/start-bd" />
        <meta property="og:title" content="About Start BD | Parent Company of WriteBD" />
        <meta property="og:description" content="Start BD is a Bangladesh-based technology company building innovative digital products." />
        <meta property="og:url" content="https://writebd.com/start-bd" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Start BD",
            "description": "Bangladesh-based technology company building innovative digital products",
            "url": "https://writebd.com/start-bd",
            "logo": "https://writebd.com/favicon.jpg",
            "foundingDate": "2024",
            "foundingLocation": {
              "@type": "Place",
              "name": "Dhaka, Bangladesh"
            },
            "areaServed": "Bangladesh",
            "sameAs": []
          })}
        </script>
      </Helmet>
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto max-w-5xl text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <Building2 className="w-4 h-4" />
              <span className="text-sm font-medium">Parent Company of WriteBD</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Start <span className="text-primary">BD</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              স্টার্ট বিডি
            </p>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Building innovative digital products that empower Bangladesh's growing digital economy. 
              We create technology solutions that are locally relevant and globally competitive.
            </p>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="w-5 h-5" />
              <span>Dhaka, Bangladesh</span>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-2 text-primary mb-4">
                  <Target className="w-5 h-5" />
                  <span className="font-semibold">Our Mission</span>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Empowering Bangladesh Through Technology
                </h2>
                <p className="text-muted-foreground mb-4">
                  Start BD was founded with a simple yet powerful mission: to build world-class digital 
                  products that serve the unique needs of Bangladesh while meeting global standards.
                </p>
                <p className="text-muted-foreground">
                  We believe that Bangladesh has immense potential in the digital economy, and we're 
                  committed to creating tools that help students, professionals, and businesses thrive 
                  in the digital age.
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <Rocket className="w-5 h-5" />
                  <span className="font-semibold">Our Vision</span>
                </div>
                <p className="text-lg text-foreground font-medium mb-4">
                  "To become Bangladesh's leading technology company, creating products that 
                  impact millions of lives."
                </p>
                <p className="text-muted-foreground">
                  "বাংলাদেশের শীর্ষস্থানীয় প্রযুক্তি কোম্পানি হয়ে লক্ষ লক্ষ মানুষের জীবনে প্রভাব ফেলা।"
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do at Start BD
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div 
                  key={index} 
                  className="bg-background rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{value.title}</h3>
                  <p className="text-sm text-primary mb-2">{value.titleBn}</p>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Products</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Digital solutions designed for Bangladesh
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {products.map((product, index) => (
                <div 
                  key={index}
                  className="bg-muted/30 rounded-xl p-6 border border-border"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.status === "Live" 
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                    }`}>
                      {product.status}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  {product.status === "Live" && (
                    <Button asChild variant="outline" size="sm">
                      <Link to={product.href} className="flex items-center gap-2">
                        Visit <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4 bg-primary/5">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Get in Touch</h2>
            <p className="text-muted-foreground mb-8">
              Interested in partnering with us or learning more about Start BD?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-5 h-5" />
                <span>hello@startbd.com</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
            <Button asChild size="lg">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutStartBD;
