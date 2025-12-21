import AIToolPage from "@/components/AIToolPage";
import { Lightbulb } from "lucide-react";

const BlogIdeasGenerator = () => {
  return (
    <AIToolPage
      title="Blog Ideas Generator"
      titleBn="ব্লগ আইডিয়া জেনারেটর"
      description="Generate fresh, engaging blog post ideas for any niche or industry"
      descriptionBn="যেকোনো নিশ বা ইন্ডাস্ট্রির জন্য নতুন, আকর্ষণীয় ব্লগ পোস্ট আইডিয়া তৈরি করুন"
      placeholder="Enter your niche, industry, or topic area (e.g., 'digital marketing in Bangladesh', 'healthy cooking recipes')..."
      placeholderBn="আপনার নিশ, ইন্ডাস্ট্রি বা বিষয় এলাকা লিখুন (যেমন, 'বাংলাদেশে ডিজিটাল মার্কেটিং', 'স্বাস্থ্যকর রান্নার রেসিপি')..."
      contentType="blogideas"
      icon={<Lightbulb className="w-6 h-6" />}
      keywords="blog ideas generator, content ideas, blog topic generator, AI content planner, ব্লগ আইডিয়া, কন্টেন্ট আইডিয়া, WriteBD, Bangladesh blog ideas"
      toolUrl="/tools/blog-ideas"
      tips={{
        en: [
          "Specify your niche or industry clearly",
          "Mention your target audience",
          "Ask for trending or evergreen topics",
          "Request ideas with SEO potential",
          "Specify content format preferences (how-to, listicle, guide)"
        ],
        bn: [
          "আপনার নিশ বা ইন্ডাস্ট্রি স্পষ্টভাবে উল্লেখ করুন",
          "টার্গেট অডিয়েন্স উল্লেখ করুন",
          "ট্রেন্ডিং বা এভারগ্রিন টপিক চান",
          "SEO সম্ভাবনাযুক্ত আইডিয়া অনুরোধ করুন",
          "কন্টেন্ট ফরম্যাট পছন্দ উল্লেখ করুন (হাউ-টু, লিস্টিকেল, গাইড)"
        ]
      }}
    />
  );
};

export default BlogIdeasGenerator;
