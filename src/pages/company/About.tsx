import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Users, Target, Heart, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Empowering Bangladeshi writers with AI technology to create exceptional content.",
  },
  {
    icon: Heart,
    title: "User-First",
    description: "Every feature we build starts with understanding our users' needs.",
  },
  {
    icon: Globe,
    title: "Local Focus",
    description: "Built specifically for Bangladesh with Bengali language support.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Growing together with students, creators, and businesses across Bangladesh.",
  },
];

const team = [
  { name: "Rafiq Ahmed", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" },
  { name: "Fatima Khan", role: "Head of Product", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face" },
  { name: "Arif Hassan", role: "Lead Engineer", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face" },
  { name: "Nusrat Jahan", role: "Head of Design", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face" },
];

const About = () => {
  const canonicalUrl = "https://writebd.com/about";
  
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "WriteBD",
    "url": "https://writebd.com",
    "logo": "https://writebd.com/favicon.jpg",
    "description": "WriteBD is Bangladesh's leading AI-powered writing platform, helping students, creators, and businesses write better content faster in English and Bengali.",
    "foundingDate": "2024",
    "founders": [
      {
        "@type": "Person",
        "name": "Rafiq Ahmed",
        "jobTitle": "Founder & CEO"
      }
    ],
    "employees": team.map(member => ({
      "@type": "Person",
      "name": member.name,
      "jobTitle": member.role,
      "image": member.image
    })),
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BD",
      "addressLocality": "Dhaka"
    },
    "sameAs": [
      "https://facebook.com/writebd",
      "https://twitter.com/writebd",
      "https://linkedin.com/company/writebd"
    ],
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "value": "10-50"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://writebd.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About Us",
        "item": canonicalUrl
      }
    ]
  };

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About WriteBD - AI Writing Platform for Bangladesh",
    "description": "Learn about WriteBD's mission to democratize AI-powered writing for Bangladesh. Meet our team and discover our values.",
    "url": canonicalUrl,
    "mainEntity": organizationSchema
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About WriteBD - AI Writing Platform for Bangladesh | Our Story & Team</title>
        <meta name="description" content="Learn about WriteBD's mission to democratize AI-powered writing for Bangladesh. Discover our story, values, and meet the team behind Bangladesh's leading AI writing platform." />
        <meta name="keywords" content="WriteBD about, AI writing Bangladesh, WriteBD team, Bengali AI writer, content creation platform, WriteBD mission, Dhaka startup" />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph */}
        <meta property="og:title" content="About WriteBD - AI Writing Platform for Bangladesh" />
        <meta property="og:description" content="Learn about WriteBD's mission to democratize AI-powered writing for Bangladesh. Meet our team and discover our values." />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://writebd.com/favicon.jpg" />
        <meta property="og:site_name" content="WriteBD" />
        <meta property="og:locale" content="en_BD" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About WriteBD - AI Writing Platform for Bangladesh" />
        <meta name="twitter:description" content="Discover WriteBD's mission and meet the team behind Bangladesh's leading AI writing platform." />
        <meta name="twitter:image" content="https://writebd.com/favicon.jpg" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(aboutPageSchema)}
        </script>
      </Helmet>

      <Header />
      
      <main itemScope itemType="https://schema.org/AboutPage">
        {/* Hero Section */}
        <header className="pt-32 pb-16 px-4" aria-labelledby="about-heading">
          <div className="container mx-auto max-w-4xl text-center">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex justify-center items-center gap-2 text-sm text-muted-foreground">
                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">About</li>
              </ol>
            </nav>
            <h1 id="about-heading" className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About <span className="text-primary">WriteBD</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" itemProp="description">
              We're on a mission to democratize AI-powered writing for Bangladesh. 
              Our platform helps students, creators, and businesses write better content faster.
            </p>
          </div>
        </header>

        {/* Story Section */}
        <section className="py-16 px-4 bg-muted/30" aria-labelledby="story-heading">
          <div className="container mx-auto max-w-4xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <article>
                <h2 id="story-heading" className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
                <p className="text-muted-foreground mb-4">
                  WriteBD was born out of a simple observation: Bangladeshi students and professionals 
                  needed better tools for content creation in both English and Bengali.
                </p>
                <p className="text-muted-foreground mb-4">
                  Founded in <time dateTime="2024">2024</time>, we've quickly grown to serve thousands of users across Bangladesh, 
                  helping them create everything from academic essays to professional blog posts.
                </p>
                <p className="text-muted-foreground">
                  Today, WriteBD is the leading AI writing platform in Bangladesh, trusted by 
                  universities, businesses, and individual creators alike.
                </p>
              </article>
              <aside className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 aspect-square flex items-center justify-center" aria-label="User statistics">
                <div className="text-center">
                  <p className="text-6xl font-bold text-primary mb-2" aria-label="Over 50,000 happy users">50K+</p>
                  <p className="text-lg text-muted-foreground">Happy Users</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 px-4" aria-labelledby="values-heading">
          <div className="container mx-auto max-w-5xl">
            <h2 id="values-heading" className="text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" role="list" aria-label="Company values">
              {values.map((value, index) => (
                <li key={index} className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4" aria-hidden="true">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 px-4 bg-muted/30" aria-labelledby="team-heading">
          <div className="container mx-auto max-w-5xl">
            <h2 id="team-heading" className="text-3xl font-bold text-foreground text-center mb-12">Meet Our Team</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" role="list" aria-label="Team members">
              {team.map((member, index) => (
                <li key={index} className="text-center" itemScope itemType="https://schema.org/Person">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role} at WriteBD`}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    loading="lazy"
                    width="96"
                    height="96"
                    itemProp="image"
                  />
                  <h3 className="font-semibold text-foreground" itemProp="name">{member.name}</h3>
                  <p className="text-sm text-muted-foreground" itemProp="jobTitle">{member.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4" aria-labelledby="cta-heading">
          <div className="container mx-auto max-w-2xl text-center">
            <h2 id="cta-heading" className="text-3xl font-bold text-foreground mb-4">Join Our Journey</h2>
            <p className="text-muted-foreground mb-8">
              Be part of the AI writing revolution in Bangladesh.
            </p>
            <nav className="flex flex-col sm:flex-row gap-4 justify-center" aria-label="Call to action">
              <Button asChild size="lg">
                <Link to="/editor" aria-label="Start writing for free with WriteBD">Start Writing Free</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/careers" aria-label="View career opportunities at WriteBD">View Careers</Link>
              </Button>
            </nav>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
