import { Helmet } from "react-helmet-async";

interface MetaTagsProps {
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: "website" | "article" | "product";
  twitterCard?: "summary" | "summary_large_image";
  noindex?: boolean;
  language?: "en" | "bn";
}

const MetaTags = ({
  title,
  titleBn,
  description,
  descriptionBn,
  keywords,
  canonical,
  ogImage = "https://writebd.com/og-image.png",
  ogType = "website",
  twitterCard = "summary_large_image",
  noindex = false,
  language = "en",
}: MetaTagsProps) => {
  const displayTitle = language === "bn" && titleBn ? titleBn : title;
  const displayDescription = language === "bn" && descriptionBn ? descriptionBn : description;
  const fullTitle = `${displayTitle} | WriteBD`;
  const baseUrl = "https://writebd.com";

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={displayDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="language" content={language === "bn" ? "Bengali" : "English"} />
      <meta name="author" content="WriteBD" />
      
      {/* Robots */}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}
      
      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={`${baseUrl}${canonical}`} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical ? `${baseUrl}${canonical}` : baseUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={displayDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="WriteBD" />
      <meta property="og:locale" content={language === "bn" ? "bn_BD" : "en_US"} />
      
      {/* Twitter */}
      <meta property="twitter:card" content={twitterCard} />
      <meta property="twitter:url" content={canonical ? `${baseUrl}${canonical}` : baseUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={displayDescription} />
      <meta property="twitter:image" content={ogImage} />
      
      {/* Additional SEO */}
      <meta name="theme-color" content="#234CE3" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      
      {/* Geo targeting for Bangladesh */}
      <meta name="geo.region" content="BD" />
      <meta name="geo.placename" content="Bangladesh" />
    </Helmet>
  );
};

export default MetaTags;
