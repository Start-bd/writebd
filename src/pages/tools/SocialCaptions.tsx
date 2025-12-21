import AIToolPage from "@/components/AIToolPage";
import { MessageSquare } from "lucide-react";

const SocialCaptions = () => {
  return (
    <AIToolPage
      title="Social Captions"
      titleBn="সোশ্যাল ক্যাপশন"
      description="Generate engaging captions for Facebook, Instagram, Twitter, and LinkedIn posts"
      descriptionBn="ফেসবুক, ইনস্টাগ্রাম, টুইটার এবং লিংকডইন পোস্টের জন্য আকর্ষণীয় ক্যাপশন তৈরি করুন"
      placeholder="Describe your post content, platform, and the message you want to convey..."
      placeholderBn="আপনার পোস্টের বিষয়বস্তু, প্ল্যাটফর্ম এবং আপনি যে বার্তা দিতে চান তা বর্ণনা করুন..."
      contentType="caption"
      icon={<MessageSquare className="w-6 h-6" />}
      keywords="social media captions, AI caption generator, Facebook captions, Twitter captions, সোশ্যাল মিডিয়া ক্যাপশন, WriteBD, Bangladesh social media"
      toolUrl="/tools/social-captions"
      tips={{
        en: [
          "Specify the platform (Instagram, Facebook, LinkedIn)",
          "Describe what the post is about",
          "Mention if you want hashtags included",
          "Indicate the target audience"
        ],
        bn: [
          "প্ল্যাটফর্ম নির্দিষ্ট করুন (ইনস্টাগ্রাম, ফেসবুক, লিংকডইন)",
          "পোস্ট সম্পর্কে বর্ণনা করুন",
          "হ্যাশট্যাগ চাইলে উল্লেখ করুন",
          "টার্গেট অডিয়েন্স নির্দেশ করুন"
        ]
      }}
    />
  );
};

export default SocialCaptions;
