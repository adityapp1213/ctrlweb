import type { ArticleSeo } from "./seo";

export type BlogConfig = {
  sourceFile: string;
  label: string;
  summary: string;
  heroImageAlt: string;
  heroImageSrc: string;
  heroMetaClassName?: string;
  seo: ArticleSeo;
  highlights?: Array<{
    title: string;
    description: string;
    tone: "rose" | "blue" | "teal" | "amber";
  }>;
};

export const blogArticles = {
  monarch: {
    sourceFile: "monarch-source.html",
    label: "Monarch",
    summary: "A thought-grounded multimodal architecture for memory, reasoning, and persistent state.",
    heroImageSrc: "/assets/blog-cards/1-mono.png",
    heroImageAlt: "A field seen through blurred branches",
    seo: {
      path: "/research/monarch",
      title: "Monarch and multimodal memory",
      description:
        "How Project Monarch turns text, images and audio into memories that a model can use across tasks.",
      image: "/assets/blog-cards/1-mono.png",
      datePublished: "2026-07-03",
      dateModified: "2026-07-04",
      keywords: [
        "monarch",
        "thought-grounded multimodal intelligence",
        "thoughtvector",
        "persistent ai memory",
        "specialist reasoning",
      ],
    },
    highlights: [
      {
        title: "multi-modal",
        description:
          "text, images, audio, video, and documents enter one shared semantic space.",
        tone: "rose",
      },
      {
        title: "thought formation",
        description:
          "raw experience becomes a structured thoughtvector before reasoning begins.",
        tone: "blue",
      },
      {
        title: "persistent memory",
        description:
          "semantic knowledge and prior episodes stay available across interactions.",
        tone: "teal",
      },
      {
        title: "specialist reasoning",
        description:
          "learned experts contribute context before a fixed-depth reasoning pass.",
        tone: "amber",
      },
    ],
  },
  "interaction-systems": {
    sourceFile: "interaction-systems-source.html",
    label: "Interaction system",
    summary: "A real-time voice architecture for conversations that understand while they unfold.",
    heroImageSrc: "/assets/blog-cards/2.2-mono.png",
    heroImageAlt: "Light through trees in motion",
    seo: {
      path: "/research/interaction-systems",
      title: "How voice agents follow a conversation",
      description:
        "How a voice agent tracks turns, interprets partial speech and prepares a reply while listening.",
      image: "/assets/blog-cards/2.2-mono.png",
      datePublished: "2026-05-30",
      dateModified: "2026-07-04",
      keywords: [
        "voice interaction systems",
        "streaming speech ai",
        "turn state",
        "real-time ai conversation",
        "voice architecture",
      ],
    },
  },
  "godel-model": {
    sourceFile: "godel-source.html",
    label: "Godel model",
    summary: "A hybrid local-cloud language model architecture that routes work where it fits.",
    heroImageSrc: "/assets/blog-cards/3-mono.png",
    heroImageAlt: "A dark canopy against the sky",
    seo: {
      path: "/research/godel-model",
      title: "Godel 1.6 and hybrid language models",
      description:
        "How Godel 1.6 runs routine tasks locally and sends harder questions to cloud models.",
      image: "/assets/blog-cards/3-mono.png",
      datePublished: "2025-08-20",
      dateModified: "2026-07-04",
      keywords: [
        "godel 1.6",
        "hybrid local-cloud ai",
        "local language model",
        "ai routing architecture",
        "private ai",
      ],
    },
  },
  "scaling-synthetic-data": {
    sourceFile: "scaling-source.html",
    label: "Scaling synthetic data",
    summary: "A practical study of turning raw web text into cleaner training data.",
    heroImageSrc: "/assets/blog-cards/4-mono.png",
    heroImageAlt: "A blurred woodland hillside",
    seo: {
      path: "/research/scaling-synthetic-data",
      title: "Scaling synthetic data with Llama 3",
      description:
        "How we use Llama 3 to turn raw web text into structured training examples for smaller language models.",
      image: "/assets/blog-cards/4-mono.png",
      datePublished: "2025-07-28",
      dateModified: "2026-07-04",
      keywords: [
        "synthetic training data",
        "llama-3 rephrasing",
        "compact language models",
        "data quality",
        "ai pretraining",
      ],
    },
  },
  "wam-0-1-dataset": {
    sourceFile: "wam-0-1-dataset-source.html",
    label: "WAM-0.1 dataset",
    summary: "A custom 150 GB robotics dataset built for training H-JEPA to predict action and change.",
    heroImageSrc: "/assets/blog-cards/5.2-mono.png",
    heroImageAlt: "Sunlight between tree trunks",
    heroMetaClassName: "simple-blog-hero-meta-wam",
    seo: {
      path: "/research/wam-0-1-dataset",
      title: "WAM-0.1 robotics dataset for H-JEPA",
      description:
        "Explore 150 GB of simulated robot actions from RoboSuite and RoboCasa for training predictive world models.",
      image: "/assets/blog-cards/5.2-mono.png",
      imageWidth: 1200,
      imageHeight: 675,
      datePublished: "2026-10-12",
      dateModified: "2026-10-25",
      keywords: [
        "WAM-0.1 dataset",
        "RoboSuite dataset",
        "RoboCasa dataset",
        "H-JEPA",
        "robot learning",
        "world action models",
      ],
    },
  },
} satisfies Record<string, BlogConfig>;

export type BlogSlug = keyof typeof blogArticles;

export function getBlogSlugs() {
  return Object.keys(blogArticles) as BlogSlug[];
}

export function getBlogConfig(slug: string) {
  return Object.hasOwn(blogArticles, slug) ? blogArticles[slug as BlogSlug] : undefined;
}

export const researchOrder: BlogSlug[] = [
  "wam-0-1-dataset", "monarch", "interaction-systems", "godel-model", "scaling-synthetic-data",
];
