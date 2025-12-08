import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const blogPosts = [
  {
    title: "How to Write SEO-Friendly Blog Posts in Bangla",
    titleBn: "বাংলায় SEO-বান্ধব ব্লগ পোস্ট কীভাবে লিখবেন",
    excerpt: "Learn the essential techniques for writing blog posts that rank well in search engines while maintaining natural Bangla language flow.",
    author: "Rafiq Ahmed",
    date: "Dec 5, 2024",
    readTime: "8 min read",
    category: "SEO",
    featured: true,
  },
  {
    title: "AI Writing Tools: A Complete Guide for Bangladeshi Writers",
    titleBn: "AI রাইটিং টুলস: বাংলাদেশি লেখকদের জন্য সম্পূর্ণ গাইড",
    excerpt: "Discover how AI writing assistants can help you create better content faster, with tips specific to Bangla content creation.",
    author: "Fatima Khan",
    date: "Dec 3, 2024",
    readTime: "12 min read",
    category: "AI Tools",
    featured: true,
  },
  {
    title: "Freelancing as a Content Writer in Bangladesh",
    titleBn: "বাংলাদেশে কন্টেন্ট রাইটার হিসেবে ফ্রিল্যান্সিং",
    excerpt: "A comprehensive guide to starting your freelance writing career, finding clients, and building a sustainable income.",
    author: "Kamal Hossain",
    date: "Nov 28, 2024",
    readTime: "15 min read",
    category: "Freelancing",
    featured: false,
  },
  {
    title: "10 Common Grammar Mistakes in Bangla Writing",
    titleBn: "বাংলা লেখায় ১০টি সাধারণ ব্যাকরণ ভুল",
    excerpt: "Avoid these common grammatical errors that even experienced writers make when writing in Bangla.",
    author: "Dr. Nasreen Akter",
    date: "Nov 25, 2024",
    readTime: "6 min read",
    category: "Writing Tips",
    featured: false,
  },
  {
    title: "How to Create Viral Facebook Content",
    titleBn: "ভাইরাল ফেসবুক কন্টেন্ট কীভাবে তৈরি করবেন",
    excerpt: "Strategies and techniques for creating engaging Facebook posts that get shared and drive traffic to your page.",
    author: "Arif Rahman",
    date: "Nov 20, 2024",
    readTime: "10 min read",
    category: "Social Media",
    featured: false,
  },
  {
    title: "YouTube Scriptwriting: Bangla vs English",
    titleBn: "ইউটিউব স্ক্রিপ্ট রাইটিং: বাংলা বনাম ইংরেজি",
    excerpt: "Compare the differences in scriptwriting approaches for Bangla and English YouTube content and when to use each.",
    author: "Sumon Das",
    date: "Nov 15, 2024",
    readTime: "9 min read",
    category: "Content",
    featured: false,
  },
];

const Blog = () => {
  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              AI Writing <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tips, tutorials, and insights for Bangla content creators and writers.
            </p>
          </div>

          {/* Featured Posts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
            {featuredPosts.map((post, index) => (
              <article
                key={index}
                className="group relative p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border hover:border-primary/50 transition-all duration-300"
              >
                <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full mb-4">
                  Featured
                </span>
                
                <h2 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-primary/80 mb-3">{post.titleBn}</p>
                
                <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                </div>
                
                <Button variant="outline" className="group/btn">
                  Read Article
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </article>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {["All", "SEO", "AI Tools", "Freelancing", "Writing Tips", "Social Media", "Content"].map((tag) => (
              <Button
                key={tag}
                variant={tag === "All" ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {tag}
              </Button>
            ))}
          </div>

          {/* Regular Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {regularPosts.map((post, index) => (
              <article
                key={index}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full mb-4">
                  {post.category}
                </span>
                
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-3">{post.titleBn}</p>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{post.author}</span>
                  <span>{post.readTime}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="text-center mt-16 p-8 rounded-2xl bg-card border border-border">
            <h2 className="text-2xl font-bold mb-3">Stay Updated</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Get the latest writing tips and AI tools updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
