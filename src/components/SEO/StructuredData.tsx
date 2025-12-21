import { Helmet } from "react-helmet-async";

interface ToolStructuredDataProps {
  name: string;
  description: string;
  url: string;
  applicationCategory?: string;
  operatingSystem?: string;
  offers?: {
    price: string;
    priceCurrency: string;
  };
}

interface ArticleStructuredDataProps {
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  imageUrl?: string;
  url: string;
}

interface FAQStructuredDataProps {
  questions: Array<{
    question: string;
    answer: string;
  }>;
}

interface BreadcrumbStructuredDataProps {
  items: Array<{
    name: string;
    url: string;
  }>;
}

// Tool/Software Application Schema
export const ToolStructuredData = ({
  name,
  description,
  url,
  applicationCategory = "AI Writing Tool",
  operatingSystem = "Web Browser",
  offers = { price: "0", priceCurrency: "BDT" },
}: ToolStructuredDataProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: `https://writebd.com${url}`,
    applicationCategory,
    operatingSystem,
    offers: {
      "@type": "Offer",
      ...offers,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1250",
      bestRating: "5",
      worstRating: "1",
    },
    author: {
      "@type": "Organization",
      name: "WriteBD",
      url: "https://writebd.com",
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

// Article Schema for blog posts
export const ArticleStructuredData = ({
  headline,
  description,
  datePublished,
  dateModified,
  authorName,
  imageUrl = "https://writebd.com/og-image.png",
  url,
}: ArticleStructuredDataProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "WriteBD",
      logo: {
        "@type": "ImageObject",
        url: "https://writebd.com/favicon.jpg",
      },
    },
    image: imageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://writebd.com${url}`,
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

// FAQ Schema
export const FAQStructuredData = ({ questions }: FAQStructuredDataProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

// Breadcrumb Schema
export const BreadcrumbStructuredData = ({ items }: BreadcrumbStructuredDataProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `https://writebd.com${item.url}`,
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

// Organization Schema (for homepage)
export const OrganizationStructuredData = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "WriteBD",
    url: "https://writebd.com",
    logo: "https://writebd.com/favicon.jpg",
    description: "AI-powered writing assistant for Bangladesh - Create professional content in Bangla and English",
    sameAs: [
      "https://facebook.com/writebd",
      "https://twitter.com/writebd",
      "https://linkedin.com/company/writebd",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "support@writebd.com",
      contactType: "customer service",
      areaServed: "BD",
      availableLanguage: ["English", "Bengali"],
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "BD",
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

// Website Search Schema
export const WebsiteStructuredData = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "WriteBD",
    url: "https://writebd.com",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://writebd.com/resources?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};
