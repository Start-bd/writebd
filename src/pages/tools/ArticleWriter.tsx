import AIToolPage from "@/components/AIToolPage";
import { Newspaper } from "lucide-react";

const ArticleWriter = () => {
  return (
    <AIToolPage
      title="Article Writer"
      titleBn="আর্টিকেল লেখক"
      description="Write news articles, feature stories, and journalistic content with professional quality"
      descriptionBn="পেশাদার মানের সংবাদ নিবন্ধ, ফিচার স্টোরি এবং সাংবাদিক বিষয়বস্তু লিখুন"
      placeholder="Describe the article topic, angle, and key information to include..."
      placeholderBn="নিবন্ধের বিষয়, দৃষ্টিভঙ্গি এবং মূল তথ্য বর্ণনা করুন..."
      contentType="article"
      icon={<Newspaper className="w-6 h-6" />}
      keywords="article writer, AI article generator, news writer, feature story writer, আর্টিকেল লেখক, সংবাদ লেখক, WriteBD, Bangladesh article writing"
      toolUrl="/tools/article-writer"
      tips={{
        en: [
          "Include the main topic and angle",
          "Mention key facts or data points",
          "Specify the article type (news, feature, opinion)",
          "Include target audience and publication style"
        ],
        bn: [
          "মূল বিষয় এবং দৃষ্টিভঙ্গি অন্তর্ভুক্ত করুন",
          "মূল তথ্য বা ডেটা পয়েন্ট উল্লেখ করুন",
          "নিবন্ধের ধরন উল্লেখ করুন (সংবাদ, ফিচার, মতামত)",
          "টার্গেট অডিয়েন্স এবং প্রকাশনা শৈলী অন্তর্ভুক্ত করুন"
        ]
      }}
    />
  );
};

export default ArticleWriter;
