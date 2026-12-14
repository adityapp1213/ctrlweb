import { absoluteUrl, serializeJsonLd, SITE_NAME, SITE_DESCRIPTION } from "@/lib/seo";
import { team } from "@/lib/team";
import { blogArticles, researchOrder } from "@/lib/research";
import topics from "@/content/topics.json";

const sections = {
  home: [
    ["capabilities-title", "Why Predictive World Models?"],
    ["world-action-model", "WAM-0.1"],
    ["guide-heading", "How robots learn to predict what happens next"],
    ...topics.map(topic => [topic.id, topic.title]),
    ["our-goals", "Our Mission"], ["the-timeline", "Our Timeline"],
  ],
  about: [["origin", "Atom started as a blog"], ["team", "Our team"], ["thanks", "A special thanks to Supriya Nayak"]],
  research: [],
  deicida: [["word", "Deicida"], ["initiative", "Initiative Deicida"]],
};

export function SiteSchema({ page, slug }: { page: keyof typeof sections; slug?: string }) {
  const article = slug && researchOrder.find(id => id === slug);
  const path = article ? blogArticles[article].seo.path : page === "home" ? "/" : "/" + page;
  const url = absoluteUrl(path);
  const org = { "@id": absoluteUrl("/#organization") };
  const site = { "@id": absoluteUrl("/#website") };
  const people = team.map(person => ({
    "@type": "Person", "@id": absoluteUrl("/about#" + person.id),
    url: absoluteUrl("/about#" + person.id), name: person.name, jobTitle: person.role,
    image: absoluteUrl(person.portrait), affiliation: org,
    sameAs: person.id === "aditya"
      ? [person.profile, "https://github.com/adityapp1213", "https://www.instagram.com/why.adi_tya"]
      : [person.profile],
  }));
  const label = { home: SITE_NAME, about: "About Us", research: "Research", deicida: "Initiative Deicida" }[page];
  const crumbs = [[SITE_NAME, "/"]];
  if (page !== "home") crumbs.push([label, "/" + page]);
  if (article) crumbs.push([blogArticles[article].label, path]);
  const graph = [
    { "@type": "Organization", ...org, name: SITE_NAME, alternateName: "Atom Control",
      url: absoluteUrl("/"), description: SITE_DESCRIPTION, foundingDate: "2025",
      logo: absoluteUrl("/assets/atom-mark-favicon.png"), founder: { "@id": people[0]["@id"] } },
    { "@type": "WebSite", ...site, name: SITE_NAME, url: absoluteUrl("/"), publisher: org },
    ...(page === "about" ? people : [people[0]]),
    {
      "@type": page === "about" ? "AboutPage" : page === "research" && !article ? "CollectionPage" : "WebPage",
      "@id": url, url, isPartOf: site, publisher: org,
      name: article ? blogArticles[article].seo.title : label,
      mainEntity: article ? { "@id": url + "#article" } : page === "research" ? {
        "@type": "ItemList",
        itemListElement: researchOrder.map((id, index) => ({
          "@type": "ListItem", position: index + 1, name: blogArticles[id].label,
          url: absoluteUrl(blogArticles[id].seo.path),
        })),
      } : page === "deicida" ? undefined : org,
      hasPart: [...sections[page], ["faq", "Frequently asked questions"]].map(([id, name]) => ({
        "@type": "WebPageElement", url: url + "#" + id, name,
      })),
    },
    ...(page === "home" ? [] : [{
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, link], index) => ({
        "@type": "ListItem", position: index + 1, name, item: absoluteUrl(link),
      })),
    }]),
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: serializeJsonLd({ "@context": "https://schema.org", "@graph": graph }),
  }} />;
}
