import AIToolPage from "@/components/AIToolPage";
import { PenLine } from "lucide-react";

const BlogWriter = () => {
  return (
    <AIToolPage
      title="Blog Writer"
      titleBn="ব্লগ রাইটার"
      description="Create engaging blog posts optimized for SEO and reader engagement. Perfect for content creators, marketers, and businesses."
      descriptionBn="SEO এবং পাঠক সম্পৃক্ততার জন্য অপ্টিমাইজড আকর্ষণীয় ব্লগ পোস্ট তৈরি করুন। কন্টেন্ট ক্রিয়েটর, মার্কেটার এবং ব্যবসায়ীদের জন্য উপযুক্ত।"
      placeholder="Describe your blog topic, e.g., 'Write a blog post about the top 10 tourist destinations in Bangladesh' or 'Create a guide about starting a freelancing career in 2024'"
      placeholderBn="আপনার ব্লগের বিষয় বর্ণনা করুন, যেমন: 'বাংলাদেশের সেরা ১০টি পর্যটন স্থান নিয়ে একটি ব্লগ পোস্ট লিখুন' অথবা '২০২৪ সালে ফ্রিল্যান্সিং ক্যারিয়ার শুরু করার গাইড তৈরি করুন'"
      contentType="blog"
      icon={<PenLine className="w-8 h-8" />}
      keywords="blog writer, AI blog generator, blog post writer, SEO blog writer, content creator tool, বাংলা ব্লগ রাইটার, WriteBD, Bangladesh blog writing"
      toolUrl="/tools/blog-writer"
      tips={{
        en: [
          "Include your target keyword for better SEO",
          "Mention the desired word count if needed",
          "Specify your target audience",
          "Add specific points you want covered",
        ],
        bn: [
          "ভালো SEO এর জন্য আপনার টার্গেট কীওয়ার্ড অন্তর্ভুক্ত করুন",
          "প্রয়োজনে কাঙ্ক্ষিত শব্দ সংখ্যা উল্লেখ করুন",
          "আপনার টার্গেট অডিয়েন্স নির্দিষ্ট করুন",
          "আপনি যে পয়েন্টগুলো কভার করতে চান তা যোগ করুন",
        ],
      }}
    />
  );
};

export default BlogWriter;
