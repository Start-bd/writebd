import AIToolPage from "@/components/AIToolPage";
import { Heading } from "lucide-react";

const HeadlineGenerator = () => {
  return (
    <AIToolPage
      title="Headline Generator"
      titleBn="হেডলাইন জেনারেটর"
      description="Create catchy, SEO-optimized headlines that grab attention and drive clicks"
      descriptionBn="আকর্ষণীয়, SEO-অপ্টিমাইজড হেডলাইন তৈরি করুন যা মনোযোগ আকর্ষণ করে এবং ক্লিক বাড়ায়"
      placeholder="Enter your topic or keyword, and specify the type of content (blog post, news article, product page)..."
      placeholderBn="আপনার বিষয় বা কীওয়ার্ড লিখুন এবং কন্টেন্টের ধরন নির্দিষ্ট করুন (ব্লগ পোস্ট, সংবাদ নিবন্ধ, প্রোডাক্ট পেজ)..."
      contentType="headline"
      icon={<Heading className="w-6 h-6" />}
      keywords="headline generator, AI headline tool, SEO headlines, title generator, হেডলাইন জেনারেটর, শিরোনাম তৈরি, WriteBD, Bangladesh SEO tool"
      toolUrl="/tools/headline-generator"
      tips={{
        en: [
          "Include your main keyword or topic",
          "Specify the content type (blog, news, landing page)",
          "Mention your target audience if relevant",
          "Ask for multiple headline variations",
          "Request power words or emotional triggers"
        ],
        bn: [
          "আপনার মূল কীওয়ার্ড বা বিষয় অন্তর্ভুক্ত করুন",
          "কন্টেন্ট টাইপ উল্লেখ করুন (ব্লগ, নিউজ, ল্যান্ডিং পেজ)",
          "প্রাসঙ্গিক হলে টার্গেট অডিয়েন্স উল্লেখ করুন",
          "একাধিক হেডলাইন ভেরিয়েশন চান",
          "পাওয়ার ওয়ার্ড বা ইমোশনাল ট্রিগার অনুরোধ করুন"
        ]
      }}
    />
  );
};

export default HeadlineGenerator;
