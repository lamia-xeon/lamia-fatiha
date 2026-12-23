import type { Project } from "@/types";

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const pocketx: Project = {
  slug: "pocketx",
  title: "PocketX ERP",
  category: "Enterprise Mobile Application",
  platform: "Android",
  status: "Published on Google Play",
  summary:
    "An ERP mobile application supporting business operations across HR, sales, purchase, orders and supply chain.",
  highlights: ["Built from initial implementation to production release", "Still maintained and improved"],
  features: ["HR", "Sales", "Purchase", "Orders", "Supply Chain"],
  stack: ["React Native", "Expo", "TypeScript", "GraphQL", "Apollo Client"],
  playUrl: play("app.pocketx.erp"),
};

export const games: Project[] = [
  {
    slug: "think-and-learn",
    title: "Think & Learn",
    category: "Educational Mobile Game",
    audience: "Children aged 5–12",
    platform: "Android",
    status: "Published on Google Play",
    summary:
      "An offline thinking-skills game that develops children's logical thinking and problem-solving through six interactive mini-games.",
    highlights: ["Plays offline", "Adaptive levels", "Child-friendly interaction"],
    features: ["Patterns", "Puzzles", "Seek and Find", "Sorting", "Maze", "Blocks", "Voice guidance", "Adaptive levels", "Hints", "Stars and badges"],
    stack: [],
    playUrl: play("com.xeon.thinkandlearn"),
  },
  {
    slug: "count-and-learn",
    title: "Count & Learn",
    category: "Educational Mobile Game",
    platform: "Android",
    status: "Published on Google Play",
    summary:
      "A number-learning app for children with five interactive mini-games, voice prompts, adaptive difficulty and progress tracking.",
    highlights: ["Interactive number learning", "Progress tracking", "Adaptive difficulty"],
    features: ["Five mini-games", "Voice prompts", "Adaptive difficulty", "Progress tracking", "Number-learning activities"],
    stack: ["React Native", "Expo", "TypeScript", "SQLite"],
    playUrl: play("com.xeon.countandlearn"),
  },
  {
    slug: "pop-and-learn",
    title: "Pop & Learn",
    category: "Educational Mobile Game",
    audience: "Children aged 3–7",
    platform: "Android",
    status: "Published on Google Play",
    summary:
      "An offline early-learning game that introduces children to letters and spelling through five interactive mini-games.",
    highlights: ["Plays offline", "Voice guidance", "Reward system"],
    features: ["Five learning mini-games", "Letters and spelling activities", "Voice guidance", "Reward system", "Offline gameplay"],
    stack: ["React Native", "Expo", "TypeScript"],
    playUrl: play("com.xeon.popandlearn"),
  },
];

export const allProjects = [pocketx, ...games];
