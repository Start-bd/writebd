import AIToolPage from "@/components/AIToolPage";
import { FileUser } from "lucide-react";

const CVResume = () => {
  return (
    <AIToolPage
      title="CV & Resume"
      titleBn="সিভি ও রেজিউমে"
      description="Create professional CVs and resumes tailored to your industry. Stand out to employers with compelling career summaries."
      descriptionBn="আপনার শিল্পের জন্য তৈরি পেশাদার সিভি এবং রেজিউমে তৈরি করুন। আকর্ষণীয় ক্যারিয়ার সারাংশ দিয়ে নিয়োগকর্তাদের দৃষ্টি আকর্ষণ করুন।"
      placeholder="Describe your background, e.g., 'Create a resume for a software developer with 3 years experience in React and Node.js' or 'Write a CV for a fresh graduate in Business Administration applying for marketing roles'"
      placeholderBn="আপনার পটভূমি বর্ণনা করুন, যেমন: 'React এবং Node.js-এ ৩ বছরের অভিজ্ঞতা সহ একজন সফটওয়্যার ডেভেলপারের জন্য রেজিউমে তৈরি করুন' অথবা 'মার্কেটিং পদে আবেদনকারী বিজনেস অ্যাডমিনিস্ট্রেশনে সদ্য স্নাতকের জন্য সিভি লিখুন'"
      contentType="cv"
      icon={<FileUser className="w-8 h-8" />}
      tips={{
        en: [
          "List your key skills and years of experience",
          "Mention the job title you're applying for",
          "Include your educational background",
          "Add notable achievements and certifications",
        ],
        bn: [
          "আপনার মূল দক্ষতা এবং অভিজ্ঞতার বছর তালিকাভুক্ত করুন",
          "আপনি যে পদের জন্য আবেদন করছেন তা উল্লেখ করুন",
          "আপনার শিক্ষাগত পটভূমি অন্তর্ভুক্ত করুন",
          "উল্লেখযোগ্য অর্জন এবং সার্টিফিকেশন যোগ করুন",
        ],
      }}
    />
  );
};

export default CVResume;
