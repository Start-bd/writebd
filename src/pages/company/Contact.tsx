import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, MessageCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import { Helmet } from "react-helmet-async";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    description: "support@writebd.com",
    detail: "We reply within 24 hours",
  },
  {
    icon: Phone,
    title: "Phone",
    description: "+880 1234-567890",
    detail: "Mon-Fri, 9am-6pm BST",
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat with us",
    detail: "Available 24/7",
  },
  {
    icon: MapPin,
    title: "Office",
    description: "Dhaka, Bangladesh",
    detail: "Gulshan-2, Road 45",
  },
];

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }).max(100, { message: "Name must be less than 100 characters" }),
  email: z.string().trim().email({ message: "Please enter a valid email address" }).max(255, { message: "Email must be less than 255 characters" }),
  subject: z.string().trim().min(1, { message: "Subject is required" }).max(200, { message: "Subject must be less than 200 characters" }),
  message: z.string().trim().min(1, { message: "Message is required" }).max(2000, { message: "Message must be less than 2000 characters" })
});

const RATE_LIMIT_KEY = "contact_form_submissions";
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

const getSubmissionTimestamps = (): number[] => {
  try {
    const stored = localStorage.getItem(RATE_LIMIT_KEY);
    if (!stored) return [];
    const timestamps = JSON.parse(stored) as number[];
    const now = Date.now();
    // Filter out timestamps older than the rate limit window
    return timestamps.filter(ts => now - ts < RATE_LIMIT_WINDOW_MS);
  } catch {
    return [];
  }
};

const addSubmissionTimestamp = () => {
  const timestamps = getSubmissionTimestamps();
  timestamps.push(Date.now());
  localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(timestamps));
};

const checkRateLimit = (): { allowed: boolean; remainingSeconds: number } => {
  const timestamps = getSubmissionTimestamps();
  if (timestamps.length < RATE_LIMIT_MAX) {
    return { allowed: true, remainingSeconds: 0 };
  }
  const oldestTimestamp = Math.min(...timestamps);
  const remainingMs = RATE_LIMIT_WINDOW_MS - (Date.now() - oldestTimestamp);
  return { allowed: false, remainingSeconds: Math.ceil(remainingMs / 1000) };
};

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; subject?: string; message?: string }>({});

  const validateForm = () => {
    try {
      contactSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: typeof errors = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof typeof errors] = err.message;
          }
        });
        setErrors(fieldErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check rate limit first
    const { allowed, remainingSeconds } = checkRateLimit();
    if (!allowed) {
      const minutes = Math.floor(remainingSeconds / 60);
      const seconds = remainingSeconds % 60;
      toast({
        title: "Too many submissions",
        description: `Please wait ${minutes > 0 ? `${minutes}m ` : ""}${seconds}s before submitting again.`,
        variant: "destructive"
      });
      return;
    }
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);

    try {
      const response = await supabase.functions.invoke('submit-contact', {
        body: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim()
        }
      });

      if (response.error) {
        // Check if it's a rate limit error from the edge function
        if (response.error.message?.includes('429') || response.data?.error === 'Too many submissions') {
          toast({
            title: "Too many submissions",
            description: response.data?.message || "Please wait a few minutes before submitting again.",
            variant: "destructive"
          });
          return;
        }
        throw response.error;
      }

      // Record successful submission for client-side rate limiting backup
      addSubmissionTimestamp();

      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });

      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast({
        title: "Failed to send message",
        description: "Please try again later or contact us directly via email.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact Us | WriteBD - AI Writing Platform Bangladesh</title>
        <meta name="description" content="Contact WriteBD for support, feedback, or business inquiries. Get in touch via email, phone, or live chat. We reply within 24 hours." />
        <meta name="keywords" content="WriteBD contact, AI writing support, WriteBD email, Bangladesh writing platform contact" />
        <link rel="canonical" href="https://writebd.com/contact" />
        <meta property="og:title" content="Contact Us | WriteBD" />
        <meta property="og:description" content="Get in touch with WriteBD. We're here to help with any questions about our AI writing platform." />
        <meta property="og:url" content="https://writebd.com/contact" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "WriteBD",
          image: "https://writebd.com/favicon.jpg",
          url: "https://writebd.com",
          telephone: "+880-1234-567890",
          email: "support@writebd.com",
          priceRange: "৳০–৳1999",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Gulshan-2, Road 45",
            addressLocality: "Dhaka",
            addressRegion: "Dhaka",
            addressCountry: "BD",
          },
          openingHoursSpecification: [{
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"],
            opens: "09:00",
            closes: "18:00",
          }],
        })}</script>
      </Helmet>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-8 px-4">
          <div className="container mx-auto max-w-5xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactMethods.map((method, index) => (
                <div key={index} className="p-6 rounded-xl border border-border bg-card text-center hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <method.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{method.title}</h3>
                  <p className="text-primary font-medium mb-1">{method.description}</p>
                  <p className="text-sm text-muted-foreground">{method.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-2xl">
            <div className="bg-card rounded-2xl border border-border p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={isSubmitting}
                    />
                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={isSubmitting}
                    />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    disabled={isSubmitting}
                  />
                  {errors.subject && <p className="text-sm text-destructive">{errors.subject}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your inquiry..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    disabled={isSubmitting}
                  />
                  {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
