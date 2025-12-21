import AIToolPage from "@/components/AIToolPage";
import { Languages } from "lucide-react";

const Translator = () => {
  return (
    <AIToolPage
      title="Translator"
      titleBn="অনুবাদক"
      description="Translate text between Bangla and English with natural, accurate results"
      descriptionBn="প্রাকৃতিক এবং নির্ভুল ফলাফল সহ বাংলা এবং ইংরেজির মধ্যে টেক্সট অনুবাদ করুন"
      placeholder="Paste the text you want to translate and specify the target language..."
      placeholderBn="আপনি যে টেক্সট অনুবাদ করতে চান তা পেস্ট করুন এবং লক্ষ্য ভাষা নির্দিষ্ট করুন..."
      contentType="translation"
      icon={<Languages className="w-6 h-6" />}
      keywords="translator, AI translator, Bangla to English, English to Bangla, অনুবাদক, বাংলা অনুবাদ, WriteBD, Bangladesh translation tool"
      toolUrl="/tools/translator"
      tips={{
        en: [
          "Specify source and target languages",
          "Paste the complete text to translate",
          "Mention if you need formal or casual translation",
          "For documents, translate section by section"
        ],
        bn: [
          "উৎস এবং লক্ষ্য ভাষা উল্লেখ করুন",
          "অনুবাদ করার জন্য সম্পূর্ণ টেক্সট পেস্ট করুন",
          "আনুষ্ঠানিক বা অনানুষ্ঠানিক অনুবাদ প্রয়োজন হলে উল্লেখ করুন",
          "ডকুমেন্টের জন্য সেকশন অনুযায়ী অনুবাদ করুন"
        ]
      }}
    />
  );
};

export default Translator;
