import type { Metadata } from "next";

export const SITE_URL = "https://atomctrl.com";
export const CONTACT_URL = "https://form.typeform.com/to/lmRUeiyH";
export const SITE_NAME = "Atom Ctrl";
export const SITE_DESCRIPTION =
  "Atom Ctrl studies how robots can predict the effects of their actions and plan everyday tasks at home.";
export const FOUNDER_NAME = "Aditya Prasad Panigrahi";

export type ArticleSeo = {
  path: `/${string}`;
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  keywords: string[];
};

export function createPageMetadata({
  path,
  title,
  description,
  image,
}: {
  path: `/${string}`;
  title: string;
  description: string;
  image: string;
}): Metadata {
  const images = [{ url: absoluteUrl(image), alt: title }];

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images,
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
  const title = article.title + " | Atom Ctrl";
  const image = { url: absoluteUrl(article.image), alt: article.title };

  return {
    authors: [{ name: FOUNDER_NAME, url: absoluteUrl("/about#aditya") }],
    title,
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
      authors: [absoluteUrl("/about#aditya")],
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [image],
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
      "@id": absoluteUrl("/about#aditya"),
      name: FOUNDER_NAME,
      url: absoluteUrl("/about#aditya"),
    },
    publisher: {
      "@id": absoluteUrl("/#organization"),
    },
    about: article.keywords,
    inLanguage: "en",
    isAccessibleForFree: true,
  };
}
