import AIToolPage from "@/components/AIToolPage";
import { SpellCheck } from "lucide-react";

const GrammarChecker = () => {
  return (
    <AIToolPage
      title="Grammar Checker"
      titleBn="ব্যাকরণ পরীক্ষক"
      description="Check and correct grammar, spelling, and punctuation errors. Get suggestions to improve your writing clarity and style."
      descriptionBn="ব্যাকরণ, বানান এবং বিরাম চিহ্নের ত্রুটি পরীক্ষা করুন এবং সংশোধন করুন। আপনার লেখার স্পষ্টতা এবং শৈলী উন্নত করতে পরামর্শ পান।"
      placeholder="Paste your text to check, e.g., 'Please check this paragraph for grammar errors: Bangladesh is a beautiful country it have many rivers and green fields...'"
      placeholderBn="পরীক্ষা করার জন্য আপনার টেক্সট পেস্ট করুন, যেমন: 'এই অনুচ্ছেদে ব্যাকরণ ত্রুটি পরীক্ষা করুন: বাংলাদেশ একটি সুন্দর দেশ এখানে অনেক নদী আর সবুজ মাঠ আছে...'"
      contentType="grammar"
      icon={<SpellCheck className="w-8 h-8" />}
      keywords="grammar checker, AI grammar tool, spelling checker, punctuation checker, ব্যাকরণ পরীক্ষক, বানান সংশোধক, WriteBD, Bangladesh grammar tool"
      toolUrl="/tools/grammar-checker"
      tips={{
        en: [
          "Paste your complete text for best results",
          "Specify if you want formal or casual corrections",
          "Mention if you need British or American English",
          "Ask for explanations of corrections if needed",
        ],
        bn: [
          "সেরা ফলাফলের জন্য আপনার সম্পূর্ণ টেক্সট পেস্ট করুন",
          "আপনি ফর্মাল বা ক্যাজুয়াল সংশোধন চান তা নির্দিষ্ট করুন",
          "ব্রিটিশ বা আমেরিকান ইংরেজি প্রয়োজন হলে উল্লেখ করুন",
          "প্রয়োজনে সংশোধনগুলির ব্যাখ্যা চান",
        ],
      }}
    />
  );
};

export default GrammarChecker;
