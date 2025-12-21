import AIToolPage from "@/components/AIToolPage";
import { Feather } from "lucide-react";

const StoryWriter = () => {
  return (
    <AIToolPage
      title="Story Writer"
      titleBn="গল্প লেখক"
      description="Create engaging creative stories, fiction, and narratives with AI assistance"
      descriptionBn="AI সহায়তায় আকর্ষণীয় সৃজনশীল গল্প, কল্পকাহিনী এবং বর্ণনা তৈরি করুন"
      placeholder="Describe your story idea, genre, characters, and setting..."
      placeholderBn="আপনার গল্পের ধারণা, ধরন, চরিত্র এবং পটভূমি বর্ণনা করুন..."
      contentType="story"
      icon={<Feather className="w-6 h-6" />}
      keywords="story writer, AI story generator, creative writing, fiction writer, গল্প লেখক, বাংলা গল্প, WriteBD, Bangladesh creative writing"
      toolUrl="/tools/story-writer"
      tips={{
        en: [
          "Include character names and personalities",
          "Specify the genre (romance, mystery, adventure, etc.)",
          "Describe the setting and time period",
          "Mention the mood or tone you want"
        ],
        bn: [
          "চরিত্রের নাম এবং ব্যক্তিত্ব উল্লেখ করুন",
          "ধরন উল্লেখ করুন (প্রেম, রহস্য, অ্যাডভেঞ্চার ইত্যাদি)",
          "পটভূমি এবং সময়কাল বর্ণনা করুন",
          "আপনি যে মেজাজ বা সুর চান তা উল্লেখ করুন"
        ]
      }}
    />
  );
};

export default StoryWriter;
