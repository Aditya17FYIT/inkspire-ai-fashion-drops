import design1 from "@/assets/design1.jpg";
import design2 from "@/assets/design2.jpg";
import design3 from "@/assets/design3.jpg";
import design4 from "@/assets/design4.jpg";
import design5 from "@/assets/design5.jpg";
import design6 from "@/assets/design6.jpg";

export type DesignStatus = "draft" | "live" | "in_production" | "sold_out";
export type Category = "trending" | "festival" | "minimal" | "anime" | "typography";

export interface Design {
  id: string;
  title: string;
  image: string;
  prompt: string;
  category: Category;
  likes: number;
  comments: number;
  preorderCount: number;
  status: DesignStatus;
  createdAt: string;
  tags: string[];
}

export const designs: Design[] = [
  {
    id: "1",
    title: "Neon Fracture",
    image: design1,
    prompt: "Abstract geometric shattered glass with neon yellow and coral fragments, dark void background",
    category: "trending",
    likes: 342,
    comments: 47,
    preorderCount: 18,
    status: "live",
    createdAt: "2026-04-01",
    tags: ["geometric", "neon", "abstract"],
  },
  {
    id: "2",
    title: "Cyber City Glitch",
    image: design2,
    prompt: "Futuristic cityscape with glitch art distortion, vibrant neon colors on dark background",
    category: "trending",
    likes: 521,
    comments: 63,
    preorderCount: 22,
    status: "in_production",
    createdAt: "2026-03-28",
    tags: ["cyberpunk", "glitch", "city"],
  },
  {
    id: "3",
    title: "Silent Echo",
    image: design3,
    prompt: "Minimalist anime character portrait with soft blue eyes, clean linework on white",
    category: "anime",
    likes: 289,
    comments: 35,
    preorderCount: 14,
    status: "live",
    createdAt: "2026-03-25",
    tags: ["anime", "portrait", "minimal"],
  },
  {
    id: "4",
    title: "Type Riot",
    image: design4,
    prompt: "Bold deconstructed typography collage, black and white with aggressive layout",
    category: "typography",
    likes: 198,
    comments: 22,
    preorderCount: 9,
    status: "live",
    createdAt: "2026-03-20",
    tags: ["typography", "bold", "monochrome"],
  },
  {
    id: "5",
    title: "Acid Dreams",
    image: design5,
    prompt: "Psychedelic all-over print pattern with vibrant neon swirls and organic shapes",
    category: "festival",
    likes: 456,
    comments: 58,
    preorderCount: 21,
    status: "live",
    createdAt: "2026-03-18",
    tags: ["psychedelic", "festival", "colorful"],
  },
  {
    id: "6",
    title: "Coral Odyssey",
    image: design6,
    prompt: "Surreal dreamscape with coral tree, teal waterfalls, and alien planets",
    category: "minimal",
    likes: 377,
    comments: 41,
    preorderCount: 16,
    status: "live",
    createdAt: "2026-03-15",
    tags: ["surreal", "nature", "cosmic"],
  },
];
