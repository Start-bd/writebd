import AIToolPage from "@/components/AIToolPage";
import { BookOpen } from "lucide-react";

const EssayWriter = () => {
  return (
    <AIToolPage
      title="Essay Writer"
      titleBn="প্রবন্ধ লেখক"
      description="Generate well-structured essays with proper introduction, body, and conclusion. Ideal for students, researchers, and academics."
      descriptionBn="সঠিক ভূমিকা, মূল অংশ এবং উপসংহার সহ সুগঠিত প্রবন্ধ তৈরি করুন। শিক্ষার্থী, গবেষক এবং শিক্ষাবিদদের জন্য আদর্শ।"
      placeholder="Describe your essay topic, e.g., 'Write a 500-word essay about the impact of climate change on Bangladesh' or 'Compose an argumentative essay about the importance of digital literacy'"
      placeholderBn="আপনার প্রবন্ধের বিষয় বর্ণনা করুন, যেমন: 'বাংলাদেশে জলবায়ু পরিবর্তনের প্রভাব নিয়ে ৫০০ শব্দের একটি প্রবন্ধ লিখুন' অথবা 'ডিজিটাল সাক্ষরতার গুরুত্ব নিয়ে একটি যুক্তিমূলক প্রবন্ধ রচনা করুন'"
      contentType="essay"
      icon={<BookOpen className="w-8 h-8" />}
      keywords="essay writer, AI essay generator, academic essay writer, student essay helper, প্রবন্ধ লেখক, বাংলা রচনা, WriteBD, Bangladesh essay writing"
      toolUrl="/tools/essay-writer"
      tips={{
        en: [
          "Specify the essay type (argumentative, narrative, expository)",
          "Mention the required word count",
          "Include any specific sources or references needed",
          "State your thesis or main argument",
        ],
        bn: [
          "প্রবন্ধের ধরন উল্লেখ করুন (যুক্তিমূলক, বর্ণনামূলক, ব্যাখ্যামূলক)",
          "প্রয়োজনীয় শব্দ সংখ্যা উল্লেখ করুন",
          "প্রয়োজনীয় নির্দিষ্ট উৎস বা রেফারেন্স অন্তর্ভুক্ত করুন",
          "আপনার থিসিস বা প্রধান যুক্তি বলুন",
        ],
      }}
    />
  );
};

export default EssayWriter;
