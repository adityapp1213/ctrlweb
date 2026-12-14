import { SimpleSiteNav } from "@/components/simple-site-nav";
import { SimpleResearchProcess } from "@/components/simple-research-process";
import { SimpleSiteFooter } from "@/components/simple-site-footer";
import { SimpleSiteCta } from "@/components/simple-site-cta";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/deprecated/research",
  title: "Research",
  description:
    "Research notes from atom ctrl on world models, interaction systems, and the path toward capable machines.",
  image: [
    "/assets/blog-cards/1-mono.png",
    "/assets/blog-cards/2.2-mono.png",
    "/assets/blog-cards/3-mono.png",
    "/assets/blog-cards/4-mono.png",
    "/assets/blog-cards/5.2-mono.png",
  ],
});

export default function ResearchPage() {
  return (
    <div className="simple-site-stack">
      <main className="simple-site min-h-screen bg-[#f7f7f5] text-[#171717]">
        <div className="simple-site-shell simple-site-shell-research">
          <SimpleSiteNav active="Research" />
          <SimpleResearchProcess />
        </div>
        <SimpleSiteCta />
      </main>
      <SimpleSiteFooter />
    </div>
  );
}
