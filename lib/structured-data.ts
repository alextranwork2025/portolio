import type { Locale } from "@/types/content";

const context = "https://schema.org";
export function personSchema(base: string, locale: Locale) {
  return {
    "@type": "Person",
    "@id": `${base}/#person`,
    name: "Trần Việt Anh",
    alternateName: "Alex",
    jobTitle: "Business Analyst",
    url: `${base}/${locale}/about`,
    sameAs: ["https://github.com/alextranwork2025"],
  };
}
export function websiteSchema(base: string, locale: Locale) {
  return {
    "@context": context,
    "@graph": [
      { "@type": "WebSite", "@id": `${base}/#website`, url: base, name: "Alex. | Trần Việt Anh", alternateName: "Alex.", inLanguage: ["vi", "en"], publisher: { "@id": `${base}/#person` } },
      personSchema(base, locale),
    ],
  };
}
export function profilePageSchema(base: string, locale: Locale) {
  return {
    "@context": context, "@type": "ProfilePage",
    "@id": `${base}/${locale}/about#profile`,
    url: `${base}/${locale}/about`, inLanguage: locale,
    mainEntity: personSchema(base, locale),
  };
}
export function articleSchema(base: string, locale: Locale, article: { slug: string; title: string; description: string; publishedOn: string }) {
  const url = `${base}/${locale}/articles/${article.slug}`;
  return {
    "@context": context, "@type": "BlogPosting", "@id": `${url}#article`,
    url, mainEntityOfPage: url, inLanguage: locale,
    headline: article.title, description: article.description,
    datePublished: article.publishedOn, author: personSchema(base, locale),
  };
}
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
