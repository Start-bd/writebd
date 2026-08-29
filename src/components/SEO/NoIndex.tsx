import { Helmet } from "react-helmet-async";

interface NoIndexProps {
  title?: string;
}

/**
 * Marks a private/utility route as non-indexable so it never competes
 * with public pages in search results.
 */
const NoIndex = ({ title }: NoIndexProps) => (
  <Helmet>
    {title && <title>{title}</title>}
    <meta name="robots" content="noindex, nofollow" />
    <meta name="googlebot" content="noindex, nofollow" />
  </Helmet>
);

export default NoIndex;
