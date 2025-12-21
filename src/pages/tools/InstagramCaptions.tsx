import AIToolPage from "@/components/AIToolPage";
import { Instagram } from "lucide-react";

const InstagramCaptions = () => {
  return (
    <AIToolPage
      title="Instagram Caption Generator"
      titleBn="ইনস্টাগ্রাম ক্যাপশন জেনারেটর"
      description="Create viral Instagram captions with perfect hashtags and emojis for maximum engagement"
      descriptionBn="সর্বোচ্চ এনগেজমেন্টের জন্য পারফেক্ট হ্যাশট্যাগ এবং ইমোজি সহ ভাইরাল ইনস্টাগ্রাম ক্যাপশন তৈরি করুন"
      placeholder="Describe your Instagram post (photo/reel content, brand, mood) and what message you want to share..."
      placeholderBn="আপনার ইনস্টাগ্রাম পোস্ট বর্ণনা করুন (ছবি/রিলস কন্টেন্ট, ব্র্যান্ড, মুড) এবং কী বার্তা শেয়ার করতে চান..."
      contentType="instagram"
      icon={<Instagram className="w-6 h-6" />}
      keywords="Instagram captions, AI Instagram tool, hashtag generator, viral captions, ইনস্টাগ্রাম ক্যাপশন, হ্যাশট্যাগ জেনারেটর, WriteBD, Bangladesh Instagram"
      toolUrl="/tools/instagram-captions"
      tips={{
        en: [
          "Describe your photo or reel content",
          "Specify the mood (funny, inspirational, promotional)",
          "Mention your niche for relevant hashtags",
          "Ask for emoji suggestions",
          "Request multiple caption variations"
        ],
        bn: [
          "আপনার ছবি বা রিলস কন্টেন্ট বর্ণনা করুন",
          "মুড উল্লেখ করুন (মজার, অনুপ্রেরণামূলক, প্রমোশনাল)",
          "প্রাসঙ্গিক হ্যাশট্যাগের জন্য নিশ উল্লেখ করুন",
          "ইমোজি সাজেশন চান",
          "একাধিক ক্যাপশন ভেরিয়েশন অনুরোধ করুন"
        ]
      }}
    />
  );
};

export default InstagramCaptions;
