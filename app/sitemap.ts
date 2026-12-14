import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { team } from "@/lib/team";
import terrain from "./deicida/art/terrain.png";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), images: [
      "/assets/home.png",
      "/assets/cards/why-motion.png", "/assets/cards/understand.png",
      "/assets/cards/predict-birds.png", "/assets/cards/plan.png",
      "/assets/research/wam-0-1/panda-action-sequence.png", "/assets/goal-horse.png",
    ].map(absoluteUrl) },
    { url: absoluteUrl("/research"), images: [absoluteUrl("/assets/cards/predict-birds.png")] },
    { url: absoluteUrl("/about"), images: [
      "/assets/about-trees.png", ...team.map(person => person.portrait),
    ].map(absoluteUrl) },
    { url: absoluteUrl("/deicida"), images: [absoluteUrl(terrain.src)] },
    { url: absoluteUrl("/privacy-policy"), images: [absoluteUrl("/assets/cards/understand.png")] },
    { url: absoluteUrl("/cookie-policy"), images: [absoluteUrl("/assets/cards/plan.png")] },
  ];
}
