import AIToolPage from "@/components/AIToolPage";
import { Search } from "lucide-react";

const MetaDescriptionTool = () => {
  return (
    <AIToolPage
      title="Meta Description Generator"
      titleBn="মেটা ডেসক্রিপশন জেনারেটর"
      description="Generate compelling meta descriptions for better search engine rankings and click-through rates"
      descriptionBn="উন্নত সার্চ ইঞ্জিন র‍্যাংকিং এবং ক্লিক-থ্রু রেটের জন্য আকর্ষণীয় মেটা ডেসক্রিপশন তৈরি করুন"
      placeholder="Enter your page title, main keyword, and a brief summary of the page content..."
      placeholderBn="আপনার পেজের শিরোনাম, মূল কীওয়ার্ড এবং পেজ কন্টেন্টের সংক্ষিপ্ত সারাংশ লিখুন..."
      contentType="meta"
      icon={<Search className="w-6 h-6" />}
      keywords="meta description generator, SEO meta tags, search engine optimization, meta description writer, মেটা ডেসক্রিপশন, SEO টুল, WriteBD, Bangladesh SEO"
      toolUrl="/tools/meta-description"
      tips={{
        en: [
          "Include your target keyword naturally",
          "Keep descriptions between 150-160 characters",
          "Add a clear call-to-action",
          "Make it compelling and click-worthy",
          "Describe the page's value proposition"
        ],
        bn: [
          "স্বাভাবিকভাবে টার্গেট কীওয়ার্ড অন্তর্ভুক্ত করুন",
          "বর্ণনা ১৫০-১৬০ অক্ষরের মধ্যে রাখুন",
          "একটি স্পষ্ট কল-টু-অ্যাকশন যোগ করুন",
          "আকর্ষণীয় এবং ক্লিক-যোগ্য করুন",
          "পেজের মূল্য প্রস্তাব বর্ণনা করুন"
        ]
      }}
    />
  );
};

export default MetaDescriptionTool;
