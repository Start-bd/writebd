import AIToolPage from "@/components/AIToolPage";
import { GraduationCap } from "lucide-react";

const AssignmentHelper = () => {
  return (
    <AIToolPage
      title="Assignment Helper"
      titleBn="অ্যাসাইনমেন্ট হেল্পার"
      description="Get help with academic assignments, homework, and projects. Structured solutions with explanations for better understanding."
      descriptionBn="একাডেমিক অ্যাসাইনমেন্ট, হোমওয়ার্ক এবং প্রজেক্টে সাহায্য নিন। ভালো বোঝার জন্য ব্যাখ্যা সহ সুগঠিত সমাধান।"
      placeholder="Describe your assignment, e.g., 'Help me write a report on the Liberation War of Bangladesh' or 'Create an analysis of the poem Bangla by Rabindranath Tagore'"
      placeholderBn="আপনার অ্যাসাইনমেন্ট বর্ণনা করুন, যেমন: 'বাংলাদেশের মুক্তিযুদ্ধ নিয়ে একটি রিপোর্ট লিখতে সাহায্য করুন' অথবা 'রবীন্দ্রনাথ ঠাকুরের বাংলা কবিতার বিশ্লেষণ তৈরি করুন'"
      contentType="assignment"
      icon={<GraduationCap className="w-8 h-8" />}
      keywords="assignment helper, homework help, AI study assistant, academic writing, অ্যাসাইনমেন্ট হেল্পার, হোমওয়ার্ক সাহায্য, WriteBD, Bangladesh student helper"
      toolUrl="/tools/assignment-helper"
      tips={{
        en: [
          "Include your class/grade level for appropriate content",
          "Specify the subject area (History, Science, Literature)",
          "Mention any specific format requirements",
          "List key points your teacher expects",
        ],
        bn: [
          "উপযুক্ত কন্টেন্টের জন্য আপনার ক্লাস/গ্রেড লেভেল অন্তর্ভুক্ত করুন",
          "বিষয়ের ক্ষেত্র নির্দিষ্ট করুন (ইতিহাস, বিজ্ঞান, সাহিত্য)",
          "কোনো নির্দিষ্ট ফরম্যাট প্রয়োজনীয়তা উল্লেখ করুন",
          "আপনার শিক্ষক যে মূল পয়েন্টগুলো আশা করেন তা তালিকাভুক্ত করুন",
        ],
      }}
    />
  );
};

export default AssignmentHelper;
