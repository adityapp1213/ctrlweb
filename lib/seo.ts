import type { Metadata } from "next";

export const SITE_URL = "https://atomctrl.com";
export const CONTACT_URL = "https://form.typeform.com/to/lmRUeiyH";
export const SITE_NAME = "atom ctrl";
export const SITE_DESCRIPTION =
  "atom ctrl builds world thinking machines that learn how the world changes, predict outcomes, and help robots act across longer tasks.";
export const FOUNDER_NAME = "aditya prasad panigrahi";

export type ArticleSeo = {
  path: `/${string}`;
  title: string;
  description: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  datePublished: string;
  dateModified?: string;
  keywords: string[];
};

export function createPageMetadata({
  path,
  title,
  description,
  image = "/assets/atom-ctrl-og.png",
  keywords,
}: {
  path: `/${string}`;
  title: string;
  description: string;
  image?: string | string[];
  keywords?: string[];
}): Metadata {
  const images = Array.isArray(image) ? image : [image];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: images.map((url) => ({ url, alt: title })),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function createArticleMetadata(article: ArticleSeo): Metadata {
  const shareImageUrl = absoluteUrl(article.image);

  const image = {
    url: shareImageUrl,
    ...(article.imageWidth ? { width: article.imageWidth } : {}),
    ...(article.imageHeight ? { height: article.imageHeight } : {}),
    alt: article.title,
  };

  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: absoluteUrl(article.path),
    },
    openGraph: {
      type: "article",
      url: absoluteUrl(article.path),
      siteName: SITE_NAME,
      title: article.title,
      description: article.description,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified ?? article.datePublished,
      authors: [FOUNDER_NAME],
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      creator: "@adityapp1213",
      images: [shareImageUrl],
    },
  };
}

export function createArticleJsonLd(article: ArticleSeo) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${absoluteUrl(article.path)}#article`,
    headline: article.title,
    description: article.description,
    url: absoluteUrl(article.path),
    mainEntityOfPage: absoluteUrl(article.path),
    image: absoluteUrl(article.image),
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    author: {
      "@type": "Person",
      name: FOUNDER_NAME,
      url: `${SITE_URL}/deprecated/team#aditya`,
    },
    publisher: {
      "@id": `${SITE_URL}/deprecated#organization`,
    },
    about: article.keywords,
    inLanguage: "en",
    isAccessibleForFree: true,
  };
}
