import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement as h } from "react";
import { ImageResponse } from "next/og";
import { blogArticles, researchOrder } from "@/lib/research";

const cards = new Map<string, { title: string; image: string }>([
  ["home", { title: "Predictive world models for robots", image: "/assets/cards/understand.png" }],
  ["about", { title: "Atom started as a blog.", image: "/assets/about-trees.png" }],
  ["research", { title: "Robotics and AI research", image: "/assets/cards/predict-birds.png" }],
  ["deicida", { title: "Initiative Deicida", image: "/terrain.png" }],
  ...researchOrder.map(slug => [slug, blogArticles[slug].seo] as const),
]);

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return [...cards.keys()].map(slug => ({ slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const card = cards.get(slug);
  if (!card) return new Response(null, { status: 404 });
  const [art, mark, serif] = await Promise.all([
    slug === "deicida"
      ? readFile(join(process.cwd(), "app/deicida/art/terrain.png"))
      : readFile(join(process.cwd(), "public/assets", card.image.slice("/assets/".length))),
    readFile(join(process.cwd(), "public/assets/atom-mark-favicon.png")),
    readFile(join(process.cwd(), "public/fonts/Instrument_Serif/InstrumentSerif-Regular.ttf")),
  ]);
  const src = (file: Buffer) => "data:image/png;base64," + file.toString("base64");
  return new ImageResponse(
    h("div", { style: {
      display: "flex", width: "100%", height: "100%", padding: 30,
      background: "#f7f5ef", color: "#23231f", alignItems: "center",
    } },
      h("div", { style: { display: "flex", flexDirection: "column", justifyContent: "space-between",
        width: 570, height: 570, padding: "30px 42px 30px 24px" } },
        h("div", { style: { display: "flex", alignItems: "center", fontSize: 40 } },
          h("img", { src: src(mark), width: 50, height: 42, style: { marginRight: 14 } }), "Atom Ctrl"),
        h("div", { style: { fontSize: card.title.length > 30 ? 76 : 88, lineHeight: 1.02 } }, card.title)),
      h("img", { src: src(art), width: 570, height: 570, style: {
        objectFit: slug === "home" ? "contain" : "cover", background: "white", borderRadius: 32,
      } })),
    { width: 1200, height: 630, fonts: [{ name: "Instrument Serif", data: serif }] }
  );
}
