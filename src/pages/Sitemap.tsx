import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const sitemapData = {
  "Main Pages": [
    { name: "Home", nameBn: "হোম", href: "/" },
    { name: "Editor", nameBn: "এডিটর", href: "/editor" },
    { name: "All Tools", nameBn: "সব টুলস", href: "/tools" },
    { name: "Sitemap", nameBn: "সাইটম্যাপ", href: "/sitemap" },
  ],
  "AI Writing Tools": [
    { name: "Blog Writer", nameBn: "ব্লগ রাইটার", href: "/tools/blog-writer" },
    { name: "Essay Writer", nameBn: "প্রবন্ধ লেখক", href: "/tools/essay-writer" },
    { name: "Article Writer", nameBn: "আর্টিকেল রাইটার", href: "/tools/article-writer" },
    { name: "Story Writer", nameBn: "গল্প লেখক", href: "/tools/story-writer" },
    { name: "Assignment Helper", nameBn: "অ্যাসাইনমেন্ট হেল্পার", href: "/tools/assignment-helper" },
    { name: "CV & Resume Builder", nameBn: "সিভি ও রেজিউমে", href: "/tools/cv-resume" },
    { name: "Grammar Checker", nameBn: "ব্যাকরণ পরীক্ষক", href: "/tools/grammar-checker" },
    { name: "Email Writer", nameBn: "ইমেইল রাইটার", href: "/tools/email-writer" },
    { name: "Translator", nameBn: "অনুবাদক", href: "/tools/translator" },
    { name: "Government Letters", nameBn: "সরকারি পত্র", href: "/tools/government-letters" },
    { name: "Headline Generator", nameBn: "শিরোনাম জেনারেটর", href: "/tools/headline-generator" },
    { name: "Meta Description Tool", nameBn: "মেটা বিবরণ", href: "/tools/meta-description" },
    { name: "Blog Ideas Generator", nameBn: "ব্লগ আইডিয়া", href: "/tools/blog-ideas" },
    { name: "Social Media Captions", nameBn: "সোশ্যাল মিডিয়া ক্যাপশন", href: "/tools/social-captions" },
    { name: "Instagram Captions", nameBn: "ইনস্টাগ্রাম ক্যাপশন", href: "/tools/instagram-captions" },
    { name: "YouTube Script Generator", nameBn: "ইউটিউব স্ক্রিপ্ট", href: "/tools/youtube-script" },
  ],
  "Resources": [
    { name: "All Resources", nameBn: "সব রিসোর্স", href: "/resources" },
    { name: "Templates", nameBn: "টেমপ্লেট", href: "/resources/templates" },
    { name: "Blog", nameBn: "ব্লগ", href: "/resources/blog" },
    { name: "Writing Tips", nameBn: "লেখার টিপস", href: "/resources/writing-tips" },
    { name: "SEO Guide", nameBn: "SEO গাইড", href: "/resources/seo-guide" },
    { name: "Freelancing BD", nameBn: "ফ্রিল্যান্সিং BD", href: "/resources/freelancing-bd" },
  ],
  "Blog Posts": [
    { name: "Best AI Writing Tools in Bangladesh: How to Choose", nameBn: "বাংলাদেশে সেরা AI লেখার টুল বেছে নেবেন যেভাবে", href: "/blog/best-ai-writing-tools-bangladesh-2024" },
    { name: "Make Money with AI Writing", nameBn: "AI লেখা দিয়ে অর্থ উপার্জন", href: "/blog/make-money-ai-writing-bangladesh" },
    { name: "SEO Friendly Blog Posts in Bangla", nameBn: "বাংলায় SEO ফ্রেন্ডলি ব্লগ পোস্ট", href: "/blog/seo-friendly-blog-posts-bangla" },
    { name: "Bangla SEO Guide", nameBn: "বাংলা SEO গাইড", href: "/blog/bangla-seo-guide" },
    { name: "AI Writing Tools: A Complete Guide for Bangladeshi Writers", nameBn: "AI রাইটিং টুলস: বাংলাদেশি লেখকদের জন্য সম্পূর্ণ গাইড", href: "/blog/ai-writing-tools-bangladesh-guide" },
    { name: "Freelancing as a Content Writer in Bangladesh", nameBn: "বাংলাদেশে কন্টেন্ট রাইটার হিসেবে ফ্রিল্যান্সিং", href: "/blog/freelancing-content-writer-bangladesh" },
    { name: "10 Common Grammar Mistakes in Bangla Writing", nameBn: "বাংলা লেখায় ১০টি সাধারণ ব্যাকরণ ভুল", href: "/blog/common-grammar-mistakes-bangla" },
    { name: "How to Create Viral Facebook Content", nameBn: "ভাইরাল ফেসবুক কন্টেন্ট কীভাবে তৈরি করবেন", href: "/blog/viral-facebook-content-strategies" },
    { name: "YouTube Scriptwriting: Bangla vs English", nameBn: "ইউটিউব স্ক্রিপ্ট রাইটিং: বাংলা বনাম ইংরেজি", href: "/blog/youtube-scriptwriting-bangla-english" },
  ],
  "Company": [
    { name: "About Us", nameBn: "আমাদের সম্পর্কে", href: "/about" },
    { name: "Pricing", nameBn: "মূল্য", href: "/pricing" },
    { name: "Contact", nameBn: "যোগাযোগ", href: "/contact" },
    { name: "Careers", nameBn: "ক্যারিয়ার", href: "/careers" },
    { name: "Start BD", nameBn: "স্টার্ট বিডি", href: "/start-bd" },
  ],
  "Legal": [
    { name: "Privacy Policy", nameBn: "গোপনীয়তা নীতি", href: "/privacy" },
    { name: "Terms of Service", nameBn: "সেবার শর্তাবলী", href: "/terms" },
    { name: "Refund Policy", nameBn: "রিফান্ড নীতি", href: "/refund" },
    { name: "Cookie Policy", nameBn: "কুকি নীতি", href: "/cookies" },
  ],
};

const Sitemap = () => {
  const totalPages = Object.values(sitemapData).reduce((acc, links) => acc + links.length, 0);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Sitemap | WriteBD - All Pages</title>
        <meta name="description" content="Complete sitemap of WriteBD. Find all AI writing tools, resources, blog posts, and pages. Navigate to any section of our Bangla and English content generator platform." />
        <meta name="keywords" content="WriteBD sitemap, all pages, AI writing tools list, WriteBD navigation" />
        <link rel="canonical" href="https://writebd.com/sitemap" />
        <meta property="og:title" content="Sitemap | WriteBD" />
        <meta property="og:description" content="Complete sitemap of WriteBD with all AI writing tools and resources." />
        <meta property="og:url" content="https://writebd.com/sitemap" />
        <meta property="og:type" content="website" />
      </Helmet>

      <Header />

      <main className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-5xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li>/</li>
              <li className="text-foreground font-medium" aria-current="page">Sitemap</li>
            </ol>
          </nav>

          <header className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Sitemap</h1>
            <p className="text-lg text-muted-foreground">
              Complete list of all {totalPages} pages on WriteBD. Find AI writing tools, resources, blog posts, and more.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(sitemapData).map(([category, links]) => (
              <section key={category} className="p-6 rounded-xl border border-border bg-card">
                <h2 className="text-xl font-semibold text-foreground mb-4 pb-2 border-b border-border">
                  {category}
                </h2>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link 
                        to={link.href} 
                        className="text-primary hover:underline hover:text-primary/80 transition-colors block"
                      >
                        {link.name}
                        <span className="text-muted-foreground text-sm ml-2">({link.nameBn})</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* XML Sitemap Link */}
          <section className="mt-12 p-6 rounded-xl border border-border bg-muted/30 text-center">
            <h2 className="text-lg font-semibold text-foreground mb-2">For Search Engines</h2>
            <p className="text-muted-foreground mb-4">
              Looking for the XML sitemap? Access it directly for search engine submission.
            </p>
            <a 
              href="/sitemap.xml" 
              className="text-primary hover:underline font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              View XML Sitemap →
            </a>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Sitemap;
