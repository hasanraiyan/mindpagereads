import { Book } from "@/types";
import { Metadata } from "next";

export const SITE_CONFIG = {
  name: "MindpageReads",
  url: "https://mindpagereads.com", // update or customize
  description: "Animated book summaries, actionable key takeaways, affiliate reading recommendations, and software developer principles.",
  author: "MindpageReads",
  twitter: "@MindpageReads",
};

export function constructMetadata({
  title,
  description,
  image,
  type = "website",
  canonical,
}: {
  title?: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
  canonical?: string;
}): Metadata {
  const pageTitle = title ? `${title} | ${SITE_CONFIG.name}` : `${SITE_CONFIG.name} - Book Summaries & Reading Insights`;
  const pageDescription = description || SITE_CONFIG.description;
  const pageImage = image || `${SITE_CONFIG.url}/og-image.png`;

  return {
    title: pageTitle,
    description: pageDescription,
    authors: [{ name: SITE_CONFIG.author }],
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonical || SITE_CONFIG.url,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [pageImage],
      creator: SITE_CONFIG.twitter,
    },
    alternates: {
      canonical: canonical || SITE_CONFIG.url,
    },
  };
}

export function generateBookJsonLd(book: Book) {
  const bookSchema = {
    "@context": "https://schema.org",
    "@type": "Book",
    "name": book.title,
    "author": {
      "@type": "Person",
      "name": book.author,
    },
    "description": book.summary,
    "image": book.coverImage,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": book.rating,
      "bestRating": "5",
      "ratingCount": "128",
    },
    "offers": book.affiliateLinks.amazon ? {
      "@type": "Offer",
      "price": "15.99",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "url": book.affiliateLinks.amazon,
    } : undefined,
  };

  const videoSchema = book.youtubeId ? {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": `${book.title} - Book Summary (MindpageReads)`,
    "description": book.summary,
    "thumbnailUrl": [book.coverImage],
    "uploadDate": `${book.publishedAt}T08:00:00+00:00`,
    "embedUrl": `https://www.youtube.com/embed/${book.youtubeId}`,
  } : null;

  return [bookSchema, videoSchema].filter(Boolean);
}
