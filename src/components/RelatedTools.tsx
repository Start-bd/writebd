import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Tool {
  title: string;
  titleBn: string;
  href: string;
  description: string;
}

const allTools: Tool[] = [
  { title: "Blog Writer", titleBn: "ব্লগ রাইটার", href: "/tools/blog-writer", description: "SEO-optimized blog posts" },
  { title: "Essay Writer", titleBn: "প্রবন্ধ লেখক", href: "/tools/essay-writer", description: "Academic essays & papers" },
  { title: "Assignment Helper", titleBn: "অ্যাসাইনমেন্ট হেল্পার", href: "/tools/assignment-helper", description: "University assignments" },
  { title: "Story Writer", titleBn: "গল্প লেখক", href: "/tools/story-writer", description: "Creative stories & fiction" },
  { title: "Email Writer", titleBn: "ইমেইল রাইটার", href: "/tools/email-writer", description: "Professional emails" },
  { title: "CV & Resume", titleBn: "সিভি ও রেজিউমে", href: "/tools/cv-resume", description: "Job applications" },
  { title: "Translator", titleBn: "অনুবাদক", href: "/tools/translator", description: "Bangla ↔ English" },
  { title: "Grammar Checker", titleBn: "ব্যাকরণ পরীক্ষক", href: "/tools/grammar-checker", description: "Error-free writing" },
  { title: "Article Writer", titleBn: "আর্টিকেল লেখক", href: "/tools/article-writer", description: "News & feature articles" },
  { title: "Government Letters", titleBn: "সরকারি পত্র", href: "/tools/government-letters", description: "Official applications" },
  { title: "Headline Generator", titleBn: "শিরোনাম জেনারেটর", href: "/tools/headline-generator", description: "Catchy headlines" },
  { title: "Meta Description", titleBn: "মেটা বিবরণ", href: "/tools/meta-description", description: "SEO meta descriptions" },
  { title: "Blog Ideas", titleBn: "ব্লগ আইডিয়া", href: "/tools/blog-ideas", description: "Content inspiration" },
  { title: "Social Captions", titleBn: "সোশ্যাল ক্যাপশন", href: "/tools/social-captions", description: "Facebook & social posts" },
  { title: "Instagram Captions", titleBn: "ইনস্টাগ্রাম ক্যাপশন", href: "/tools/instagram-captions", description: "Engaging IG captions" },
  { title: "YouTube Script", titleBn: "ইউটিউব স্ক্রিপ্ট", href: "/tools/youtube-script", description: "Video scripts & outlines" },
];

// Define related tools mapping
const relatedToolsMap: Record<string, string[]> = {
  "blog": ["/tools/blog-ideas", "/tools/headline-generator", "/tools/meta-description", "/tools/article-writer"],
  "essay": ["/tools/assignment-helper", "/tools/grammar-checker", "/tools/blog-writer", "/tools/article-writer"],
  "assignment": ["/tools/essay-writer", "/tools/grammar-checker", "/tools/translator", "/tools/blog-writer"],
  "story": ["/tools/blog-writer", "/tools/youtube-script", "/tools/essay-writer", "/tools/translator"],
  "email": ["/tools/grammar-checker", "/tools/translator", "/tools/cv-resume", "/tools/government-letters"],
  "cv": ["/tools/email-writer", "/tools/government-letters", "/tools/grammar-checker", "/tools/translator"],
  "caption": ["/tools/instagram-captions", "/tools/youtube-script", "/tools/headline-generator", "/tools/blog-ideas"],
  "instagram": ["/tools/social-captions", "/tools/youtube-script", "/tools/headline-generator", "/tools/blog-ideas"],
  "youtube": ["/tools/social-captions", "/tools/instagram-captions", "/tools/story-writer", "/tools/headline-generator"],
  "translation": ["/tools/grammar-checker", "/tools/essay-writer", "/tools/email-writer", "/tools/article-writer"],
  "grammar": ["/tools/essay-writer", "/tools/blog-writer", "/tools/email-writer", "/tools/translator"],
  "article": ["/tools/blog-writer", "/tools/headline-generator", "/tools/meta-description", "/tools/blog-ideas"],
  "headline": ["/tools/blog-writer", "/tools/meta-description", "/tools/blog-ideas", "/tools/article-writer"],
  "meta": ["/tools/blog-writer", "/tools/headline-generator", "/tools/blog-ideas", "/tools/article-writer"],
  "ideas": ["/tools/blog-writer", "/tools/headline-generator", "/tools/meta-description", "/tools/article-writer"],
  "govt_letter": ["/tools/email-writer", "/tools/cv-resume", "/tools/translator", "/tools/grammar-checker"],
};

interface RelatedToolsProps {
  currentContentType: string;
  isBangla?: boolean;
}

const RelatedTools = ({ currentContentType, isBangla = false }: RelatedToolsProps) => {
  const relatedHrefs = relatedToolsMap[currentContentType] || [];
  const relatedTools = allTools.filter(tool => relatedHrefs.includes(tool.href));

  if (relatedTools.length === 0) return null;

  return (
    <section className="mt-8 p-6 rounded-xl bg-muted/30 border border-border">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        {isBangla ? "সম্পর্কিত টুলস" : "Related Tools"}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {relatedTools.map((tool) => (
          <Link
            key={tool.href}
            to={tool.href}
            className="group p-3 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-sm transition-all"
          >
            <h3 className="font-medium text-sm group-hover:text-primary transition-colors">
              {isBangla ? tool.titleBn : tool.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-1">{tool.description}</p>
            <span className="inline-flex items-center text-xs text-primary mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {isBangla ? "ব্যবহার করুন" : "Try it"}
              <ArrowRight className="w-3 h-3 ml-1" />
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-4 text-center">
        <Link 
          to="/tools" 
          className="text-sm text-primary hover:underline inline-flex items-center gap-1"
        >
          {isBangla ? "সব টুলস দেখুন" : "View all tools"}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export default RelatedTools;
