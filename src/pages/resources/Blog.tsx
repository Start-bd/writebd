import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const categories = ["All", "SEO", "AI Tools", "Freelancing", "Writing Tips", "Social Media", "Content"];

const blogPosts = [
  // Pillar Post 1
  {
    title: "Best AI Writing Tools in Bangladesh: How to Choose",
    titleBn: "বাংলাদেশে সেরা AI লেখার টুল বেছে নেবেন যেভাবে",
    excerpt: "Compare AI writing tools for Bangladesh by Bangla quality, task fit, pricing, and exports. See WriteBD’s verified features and a practical selection checklist.",
    author: "WriteBD Team",
    date: "Dec 17, 2024",
    dateISO: "2024-12-17",
    readTime: "8 min read",
    category: "AI Tools",
    featured: true,
    slug: "best-ai-writing-tools-bangladesh-2024",
  },
  // Pillar Post 2
  {
    title: "How to Write SEO Content in Bangla: Complete Guide 2024",
    titleBn: "বাংলায় SEO কন্টেন্ট লেখা: সম্পূর্ণ গাইড",
    excerpt: "Master Bangla SEO writing with keyword research, on-page optimization, and ranking strategies for Google Bangladesh.",
    author: "WriteBD Team",
    date: "Dec 17, 2024",
    dateISO: "2024-12-17",
    readTime: "12 min read",
    category: "SEO",
    featured: true,
    slug: "bangla-seo-guide",
  },
  // Pillar Post 3
  {
    title: "Make Money with AI Writing in Bangladesh: 10 Proven Methods",
    titleBn: "AI রাইটিং দিয়ে আয়: ১০টি প্রমাণিত পদ্ধতি",
    excerpt: "Discover 10 proven ways to earn ৳50,000+/month using AI writing tools. From freelancing to blogging with real income examples.",
    author: "WriteBD Team",
    date: "Dec 17, 2024",
    dateISO: "2024-12-17",
    readTime: "18 min read",
    category: "Freelancing",
    featured: true,
    slug: "make-money-ai-writing-bangladesh",
  },
  // Existing posts
  {
    title: "How to Write SEO-Friendly Blog Posts in Bangla",
    titleBn: "বাংলায় SEO-বান্ধব ব্লগ পোস্ট কীভাবে লিখবেন",
    excerpt: "Learn the essential techniques for writing blog posts that rank well in search engines while maintaining natural Bangla language flow.",
    author: "Rafiq Ahmed",
    date: "Dec 5, 2024",
    dateISO: "2024-12-05",
    readTime: "8 min read",
    category: "SEO",
    featured: false,
    slug: "seo-friendly-blog-posts-bangla",
  },
  {
    title: "AI Writing Tools: A Complete Guide for Bangladeshi Writers",
    titleBn: "AI রাইটিং টুলস: বাংলাদেশি লেখকদের জন্য সম্পূর্ণ গাইড",
    excerpt: "Discover how AI writing assistants can help you create better content faster, with tips specific to Bangla content creation.",
    author: "Fatima Khan",
    date: "Dec 3, 2024",
    dateISO: "2024-12-03",
    readTime: "12 min read",
    category: "AI Tools",
    featured: false,
    slug: "ai-writing-tools-bangladesh-guide",
  },
  {
    title: "Freelancing as a Content Writer in Bangladesh",
    titleBn: "বাংলাদেশে কন্টেন্ট রাইটার হিসেবে ফ্রিল্যান্সিং",
    excerpt: "A comprehensive guide to starting your freelance writing career, finding clients, and building a sustainable income.",
    author: "Kamal Hossain",
    date: "Nov 28, 2024",
    dateISO: "2024-11-28",
    readTime: "15 min read",
    category: "Freelancing",
    featured: false,
    slug: "freelancing-content-writer-bangladesh",
  },
  {
    title: "10 Common Grammar Mistakes in Bangla Writing",
    titleBn: "বাংলা লেখায় ১০টি সাধারণ ব্যাকরণ ভুল",
    excerpt: "Avoid these common grammatical errors that even experienced writers make when writing in Bangla.",
    author: "Dr. Nasreen Akter",
    date: "Nov 25, 2024",
    dateISO: "2024-11-25",
    readTime: "6 min read",
    category: "Writing Tips",
    featured: false,
    slug: "common-grammar-mistakes-bangla",
  },
  {
    title: "How to Create Viral Facebook Content",
    titleBn: "ভাইরাল ফেসবুক কন্টেন্ট কীভাবে তৈরি করবেন",
    excerpt: "Strategies and techniques for creating engaging Facebook posts that get shared and drive traffic to your page.",
    author: "Arif Rahman",
    date: "Nov 20, 2024",
    dateISO: "2024-11-20",
    readTime: "10 min read",
    category: "Social Media",
    featured: false,
    slug: "viral-facebook-content-strategies",
  },
  {
    title: "YouTube Scriptwriting: Bangla vs English",
    titleBn: "ইউটিউব স্ক্রিপ্ট রাইটিং: বাংলা বনাম ইংরেজি",
    excerpt: "Compare the differences in scriptwriting approaches for Bangla and English YouTube content and when to use each.",
    author: "Sumon Das",
    date: "Nov 15, 2024",
    dateISO: "2024-11-15",
    readTime: "9 min read",
    category: "Content",
    featured: false,
    slug: "youtube-scriptwriting-bangla-english",
  },
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter((post) => post.category === selectedCategory);
  
  const featuredPosts = filteredPosts.filter((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://writebd.com/resources/blog",
    name: "WriteBD Blog - AI Writing Tips & Tutorials",
    description: "Tips, tutorials, and insights for Bangla content creators and writers. Learn SEO, AI tools, freelancing, and content creation strategies.",
    url: "https://writebd.com/resources/blog",
    inLanguage: ["en", "bn"],
    publisher: {
      "@type": "Organization",
      name: "WriteBD",
      url: "https://writebd.com",
      logo: {
        "@type": "ImageObject",
        url: "https://writebd.com/favicon.jpg"
      }
    },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      alternativeHeadline: post.titleBn,
      description: post.excerpt,
      author: {
        "@type": "Person",
        name: post.author
      },
      datePublished: post.dateISO,
      articleSection: post.category,
      inLanguage: ["en", "bn"],
      publisher: {
        "@type": "Organization",
        name: "WriteBD"
      }
    }))
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://writebd.com"
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resources",
        item: "https://writebd.com/resources"
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Blog",
        item: "https://writebd.com/resources/blog"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>WriteBD Blog - AI Writing Tips, Tutorials & Insights for Bangla Writers</title>
        <meta name="description" content="Explore expert tips on SEO, AI writing tools, freelancing, and content creation for Bangla writers. Learn how to write better content in English and Bangla." />
        <meta name="keywords" content="bangla writing tips, AI writing tools, SEO blog posts, freelancing bangladesh, content writing, বাংলা লেখা, কন্টেন্ট রাইটিং" />
        <link rel="canonical" href="https://writebd.com/resources/blog" />
        
        {/* Open Graph */}
        <meta property="og:title" content="WriteBD Blog - AI Writing Tips & Tutorials" />
        <meta property="og:description" content="Expert tips on SEO, AI writing tools, freelancing, and content creation for Bangla writers." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://writebd.com/resources/blog" />
        <meta property="og:site_name" content="WriteBD" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:locale:alternate" content="bn_BD" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="WriteBD Blog - AI Writing Tips & Tutorials" />
        <meta name="twitter:description" content="Expert tips on SEO, AI writing tools, freelancing, and content creation for Bangla writers." />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbData)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <header className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                AI Writing <span className="gradient-text">Blog</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Tips, tutorials, and insights for Bangla content creators and writers.
              </p>
            </header>

            {/* Featured Posts */}
            <section aria-labelledby="featured-heading" className="mb-16">
              <h2 id="featured-heading" className="sr-only">Featured Articles</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {featuredPosts.map((post, index) => (
                  <Link key={index} to={`/blog/${post.slug}`} className="block">
                    <article
                      className="group relative p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border hover:border-primary/50 transition-all duration-300 h-full"
                      itemScope
                      itemType="https://schema.org/BlogPosting"
                    >
                      <meta itemProp="datePublished" content={post.dateISO} />
                      <meta itemProp="inLanguage" content="en" />
                      
                      <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full mb-4">
                        Featured
                      </span>
                      
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors" itemProp="headline">
                        {post.title}
                      </h3>
                      <p className="text-sm text-primary/80 mb-3" lang="bn" itemProp="alternativeHeadline">{post.titleBn}</p>
                      
                      <p className="text-muted-foreground mb-4" itemProp="description">{post.excerpt}</p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1" itemProp="author" itemScope itemType="https://schema.org/Person">
                          <User className="w-4 h-4" aria-hidden="true" />
                          <span itemProp="name">{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" aria-hidden="true" />
                          <time dateTime={post.dateISO}>{post.date}</time>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" aria-hidden="true" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      
                      <span className="inline-flex items-center text-primary font-medium group-hover:underline">
                        Read Article
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                      </span>
                    </article>
                  </Link>
                ))}
              </div>
            </section>

            {/* Category Filter */}
            <nav aria-label="Blog categories" className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </nav>

            {/* Regular Posts Grid */}
            <section aria-labelledby="all-posts-heading" className="max-w-6xl mx-auto">
              <h2 id="all-posts-heading" className="sr-only">All Blog Posts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularPosts.map((post, index) => (
                  <Link key={index} to={`/blog/${post.slug}`} className="block">
                    <article
                      className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg h-full"
                      itemScope
                      itemType="https://schema.org/BlogPosting"
                    >
                      <meta itemProp="datePublished" content={post.dateISO} />
                      
                      <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full mb-4" itemProp="articleSection">
                        {post.category}
                      </span>
                      
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors" itemProp="headline">
                        {post.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-3" lang="bn">{post.titleBn}</p>
                      
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2" itemProp="description">{post.excerpt}</p>
                      
                      <footer className="flex items-center justify-between text-xs text-muted-foreground">
                        <span itemProp="author" itemScope itemType="https://schema.org/Person">
                          <span itemProp="name">{post.author}</span>
                        </span>
                        <span>{post.readTime}</span>
                      </footer>
                    </article>
                  </Link>
                ))}
              </div>
            </section>

            {/* Newsletter CTA */}
            <aside className="text-center mt-16 p-8 rounded-2xl bg-card border border-border" aria-labelledby="newsletter-heading">
              <h2 id="newsletter-heading" className="text-2xl font-bold mb-3">Stay Updated</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Get the latest writing tips and AI tools updates delivered to your inbox.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  className="flex-1 px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button type="submit">Subscribe</Button>
              </form>
            </aside>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Blog;
