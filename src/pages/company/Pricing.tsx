import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const plans = [
  {
    name: "Free",
    price: "৳0",
    period: "forever",
    description: "Perfect for getting started",
    features: [
      "5 AI generations per day",
      "Basic templates",
      "English & Bengali support",
      "Export to TXT",
      "Community support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "৳499",
    period: "per month",
    description: "For serious writers & students",
    features: [
      "Unlimited AI generations",
      "All premium templates",
      "Priority AI processing",
      "Export to PDF & DOCX",
      "Plagiarism checker",
      "Email support",
      "No ads",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Business",
    price: "৳1,999",
    period: "per month",
    description: "For teams & organizations",
    features: [
      "Everything in Pro",
      "5 team members",
      "Team collaboration",
      "API access",
      "Custom templates",
      "Dedicated support",
      "Analytics dashboard",
      "White-label options",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const faqs = [
  {
    question: "Can I cancel anytime?",
    answer: "Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.",
  },
  {
    question: "Is there a student discount?",
    answer: "Yes! Students with a valid .edu.bd email get 50% off on Pro plans. Contact us with your student ID.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept bKash, Nagad, credit/debit cards, and bank transfers for Bangladeshi users.",
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 7-day money-back guarantee on all paid plans. See our refund policy for details.",
  },
];

const Pricing = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "WriteBD AI Writing Platform",
    description: "AI writing platform for Bangladesh with Bangla & English content generation.",
    brand: { "@type": "Brand", name: "WriteBD" },
    offers: plans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price.replace(/[^0-9]/g, "") || "0",
      priceCurrency: "BDT",
      description: p.description,
      url: "https://writebd.com/pricing",
      availability: "https://schema.org/InStock",
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Pricing Plans | WriteBD - AI Writing Platform Bangladesh</title>
        <meta name="description" content="Affordable AI writing plans for Bangladesh. Free tier with 5 daily generations. Pro plan at ৳499/month with unlimited generations. Business plans available." />
        <meta name="keywords" content="WriteBD pricing, AI writing cost, Bangladesh writing tool price, free AI writer, affordable content generator" />
        <link rel="canonical" href="https://writebd.com/pricing" />
        <meta property="og:title" content="Pricing Plans | WriteBD" />
        <meta property="og:description" content="Simple, transparent pricing for AI writing in Bangladesh. Start free, upgrade when ready." />
        <meta property="og:url" content="https://writebd.com/pricing" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your needs. No hidden fees, no surprises.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-8 px-4">
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`relative rounded-2xl border p-8 ${
                    plan.popular
                      ? "border-primary bg-primary/5 shadow-lg scale-105"
                      : "border-border bg-card"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-sm font-medium px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground mb-6">{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className="w-full"
                    variant={plan.popular ? "default" : "outline"}
                  >
                    <Link to="/editor">{plan.cta}</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-card rounded-xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Still Have Questions?</h2>
            <p className="text-muted-foreground mb-8">
              Our team is here to help you choose the right plan.
            </p>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;
