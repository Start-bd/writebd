import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is WriteBD and how does it work?",
    answer: "WriteBD is Bangladesh's leading AI-powered writing platform. Simply enter a topic or prompt, select your preferred tone and language (Bangla or English), and our AI generates high-quality content in seconds. You can create blogs, essays, social media posts, emails, and much more."
  },
  {
    question: "Is WriteBD free to use?",
    answer: "Yes! WriteBD offers a free plan with 10 AI generations per day. This is perfect for trying out the platform and light usage. For heavier usage, we offer affordable Pro and Business plans with more features and higher limits."
  },
  {
    question: "Does WriteBD support Bangla/Bengali language?",
    answer: "Absolutely! WriteBD is specifically designed for Bangladesh and offers excellent Bangla language support. Our AI is trained on Bangla literature, news, and social media content to ensure natural, fluent Bengali output that sounds human-written."
  },
  {
    question: "Can I use WriteBD for academic assignments?",
    answer: "Yes, our Assignment Helper tool is designed specifically for students. It can help you with essay drafts, research summaries, thesis outlines, and more. However, we recommend using AI as an assistant and always reviewing and personalizing the content before submission."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major payment methods popular in Bangladesh including bKash, Nagad, Rocket, and bank transfers. International users can pay via credit card, debit card, or PayPal."
  },
  {
    question: "Is the AI-generated content plagiarism-free?",
    answer: "Yes, WriteBD generates original content for each prompt. Our AI doesn't copy from existing sources - it creates unique content based on your specifications. Pro plan users also get access to our built-in plagiarism checker for extra verification."
  },
  {
    question: "Can I use WriteBD for commercial purposes?",
    answer: "Yes! You have full commercial rights to all content generated using WriteBD. You can use it for client work, your business website, marketing campaigns, or any other commercial purpose without attribution required."
  },
  {
    question: "How is WriteBD different from ChatGPT or other AI tools?",
    answer: "WriteBD is specifically optimized for Bangladesh and Bangla language. Unlike generic AI tools, we understand local context, culture, and idioms. We also offer local payment methods, Bengali customer support, and pricing designed for the Bangladeshi market."
  },
  {
    question: "Can I export my content to WordPress or other platforms?",
    answer: "Yes! You can export your content as Word documents, PDF files, or copy directly to your clipboard. We're also working on direct integrations with WordPress, Medium, and other popular publishing platforms."
  },
  {
    question: "Is my data safe with WriteBD?",
    answer: "Yes, we take data security seriously. All data is encrypted in transit and at rest. We never share your content or personal information with third parties. You own all content you create on our platform."
  }
];

const FAQSection = () => {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Do People Ask <span className="gradient-text">About WriteBD?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about WriteBD
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/50"
              >
                <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Structured Data for FAQ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
        />
      </div>
    </section>
  );
};

export default FAQSection;
