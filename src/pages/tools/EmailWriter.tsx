import AIToolPage from "@/components/AIToolPage";
import { Mail } from "lucide-react";

const EmailWriter = () => {
  return (
    <AIToolPage
      title="Email Writer"
      titleBn="ইমেইল লেখক"
      description="Craft professional emails for business, job applications, and formal communication"
      descriptionBn="ব্যবসা, চাকরির আবেদন এবং আনুষ্ঠানিক যোগাযোগের জন্য পেশাদার ইমেইল তৈরি করুন"
      placeholder="Describe the purpose of your email, recipient, and key points to include..."
      placeholderBn="আপনার ইমেইলের উদ্দেশ্য, প্রাপক এবং মূল বিষয়গুলি বর্ণনা করুন..."
      contentType="email"
      icon={<Mail className="w-6 h-6" />}
      keywords="email writer, AI email generator, professional email, business email writer, ইমেইল লেখক, পেশাদার ইমেইল, WriteBD, Bangladesh email writing"
      toolUrl="/tools/email-writer"
      tips={{
        en: [
          "Specify the recipient (boss, client, colleague)",
          "Mention the purpose clearly (request, follow-up, complaint)",
          "Include key points you want to cover",
          "Indicate the desired tone (formal, friendly, urgent)"
        ],
        bn: [
          "প্রাপক নির্দিষ্ট করুন (বস, ক্লায়েন্ট, সহকর্মী)",
          "উদ্দেশ্য স্পষ্টভাবে উল্লেখ করুন (অনুরোধ, ফলো-আপ, অভিযোগ)",
          "আপনি যে মূল বিষয়গুলি কভার করতে চান তা অন্তর্ভুক্ত করুন",
          "পছন্দসই সুর নির্দেশ করুন (আনুষ্ঠানিক, বন্ধুত্বপূর্ণ, জরুরি)"
        ]
      }}
    />
  );
};

export default EmailWriter;
