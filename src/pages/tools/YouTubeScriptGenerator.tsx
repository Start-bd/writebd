import AIToolPage from "@/components/AIToolPage";
import { Youtube } from "lucide-react";

const YouTubeScriptGenerator = () => {
  return (
    <AIToolPage
      title="YouTube Script Generator"
      titleBn="ইউটিউব স্ক্রিপ্ট জেনারেটর"
      description="Create engaging video scripts with hooks, structure, and calls-to-action for YouTube"
      descriptionBn="হুক, স্ট্রাকচার এবং কল-টু-অ্যাকশন সহ ইউটিউবের জন্য আকর্ষণীয় ভিডিও স্ক্রিপ্ট তৈরি করুন"
      placeholder="Describe your video topic, target length (5 min, 10 min), and main message you want to convey..."
      placeholderBn="আপনার ভিডিও বিষয়, টার্গেট দৈর্ঘ্য (৫ মিনিট, ১০ মিনিট) এবং মূল বার্তা বর্ণনা করুন..."
      contentType="youtube"
      icon={<Youtube className="w-6 h-6" />}
      keywords="YouTube script generator, video script writer, AI YouTube tool, content creator tool, ইউটিউব স্ক্রিপ্ট, ভিডিও স্ক্রিপ্ট, WriteBD, Bangladesh YouTuber"
      toolUrl="/tools/youtube-script"
      tips={{
        en: [
          "Specify video length (5, 10, 15 minutes)",
          "Mention your video style (tutorial, vlog, review)",
          "Include key points to cover",
          "Ask for hook/intro suggestions",
          "Request timestamps and chapter markers"
        ],
        bn: [
          "ভিডিও দৈর্ঘ্য উল্লেখ করুন (৫, ১০, ১৫ মিনিট)",
          "ভিডিও স্টাইল উল্লেখ করুন (টিউটোরিয়াল, ভ্লগ, রিভিউ)",
          "প্রধান পয়েন্ট অন্তর্ভুক্ত করুন",
          "হুক/ইন্ট্রো সাজেশন চান",
          "টাইমস্ট্যাম্প এবং চ্যাপ্টার মার্কার অনুরোধ করুন"
        ]
      }}
    />
  );
};

export default YouTubeScriptGenerator;
