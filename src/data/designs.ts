import design1 from "@/assets/design1.jpg";
import design2 from "@/assets/design2.jpg";
import design3 from "@/assets/design3.jpg";
import design4 from "@/assets/design4.jpg";
import design5 from "@/assets/design5.jpg";
import design6 from "@/assets/design6.jpg";
import design7 from "@/assets/design7.jpg";
import design8 from "@/assets/design8.jpg";
import design9 from "@/assets/design9.jpg";
import design10 from "@/assets/design10.jpg";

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
  {
    id: "7",
    title: "Sakura Kanji",
    image: design7,
    prompt: "Japanese kanji characters with cherry blossoms in neon pink on black, urban style",
    category: "anime",
    likes: 614,
    comments: 72,
    preorderCount: 24,
    status: "in_production",
    createdAt: "2026-04-05",
    tags: ["japanese", "cherry-blossom", "neon"],
  },
  {
    id: "8",
    title: "Void Spiral",
    image: design8,
    prompt: "Holographic gradient swirl pattern in teal and purple, futuristic hoodie design",
    category: "festival",
    likes: 438,
    comments: 51,
    preorderCount: 19,
    status: "live",
    createdAt: "2026-04-03",
    tags: ["holographic", "gradient", "hoodie"],
  },
  {
    id: "9",
    title: "Line Portrait",
    image: design9,
    prompt: "Minimalist single continuous line drawing face portrait on white tee, elegant and clean",
    category: "minimal",
    likes: 305,
    comments: 38,
    preorderCount: 12,
    status: "live",
    createdAt: "2026-04-08",
    tags: ["line-art", "portrait", "clean"],
  },
  {
    id: "10",
    title: "Graffiti Squad",
    image: design10,
    prompt: "Retro 90s cartoon graffiti style with bold characters and splatter paint on oversized tee",
    category: "trending",
    likes: 487,
    comments: 55,
    preorderCount: 20,
    status: "in_production",
    createdAt: "2026-04-10",
    tags: ["graffiti", "retro", "cartoon"],
  },
];

// Dummy testimonials / social proof
export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  text: string;
  designTitle: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  { id: "t1", name: "Arjun M.", avatar: "🧑‍🎨", text: "The Sakura Kanji tee is insane quality. Got so many compliments at a concert!", designTitle: "Sakura Kanji", rating: 5 },
  { id: "t2", name: "Priya S.", avatar: "👩‍💻", text: "Ordered the Neon Fracture and it's now my go-to for every outing. 10/10.", designTitle: "Neon Fracture", rating: 5 },
  { id: "t3", name: "Rohan K.", avatar: "🎧", text: "The Acid Dreams tee is FIRE. Wore it to Sunburn and it was a vibe.", designTitle: "Acid Dreams", rating: 4 },
  { id: "t4", name: "Sneha R.", avatar: "✨", text: "Customized my own text on a Line Portrait tee. Turned out beautiful!", designTitle: "Line Portrait", rating: 5 },
  { id: "t5", name: "Dev P.", avatar: "🔥", text: "Pre-ordered the Cyber City Glitch. The drop culture here is addictive.", designTitle: "Cyber City Glitch", rating: 5 },
];

// Dummy recent orders for social proof
export interface RecentOrder {
  id: string;
  customerName: string;
  city: string;
  designTitle: string;
  size: string;
  timeAgo: string;
}

export const recentOrders: RecentOrder[] = [
  { id: "o1", customerName: "Aman", city: "Mumbai", designTitle: "Sakura Kanji", size: "L", timeAgo: "2 min ago" },
  { id: "o2", customerName: "Kavya", city: "Delhi", designTitle: "Acid Dreams", size: "M", timeAgo: "8 min ago" },
  { id: "o3", customerName: "Rahul", city: "Bangalore", designTitle: "Graffiti Squad", size: "XL", timeAgo: "15 min ago" },
  { id: "o4", customerName: "Isha", city: "Pune", designTitle: "Line Portrait", size: "S", timeAgo: "22 min ago" },
  { id: "o5", customerName: "Vikram", city: "Hyderabad", designTitle: "Neon Fracture", size: "L", timeAgo: "31 min ago" },
  { id: "o6", customerName: "Ananya", city: "Chennai", designTitle: "Void Spiral", size: "M", timeAgo: "45 min ago" },
  { id: "o7", customerName: "Sahil", city: "Kolkata", designTitle: "Cyber City Glitch", size: "XXL", timeAgo: "1 hr ago" },
  { id: "o8", customerName: "Meera", city: "Jaipur", designTitle: "Silent Echo", size: "S", timeAgo: "1.5 hr ago" },
];

// Poll data
export type AttireType = "oversized-tees" | "hoodies" | "crop-tops" | "joggers" | "jackets" | "tank-tops";

export interface PollOption {
  id: AttireType;
  label: string;
  emoji: string;
  description: string;
  votes: number;
}

export const pollOptions: PollOption[] = [
  { id: "oversized-tees", label: "Oversized Tees", emoji: "👕", description: "Relaxed fit, streetwear staple", votes: 847 },
  { id: "hoodies", label: "Hoodies", emoji: "🧥", description: "Cozy & bold, perfect for layering", votes: 623 },
  { id: "crop-tops", label: "Crop Tops", emoji: "👚", description: "Festival-ready, summer vibes", votes: 412 },
  { id: "joggers", label: "Joggers", emoji: "👖", description: "Comfy athleisure with AI prints", votes: 389 },
  { id: "jackets", label: "Bomber Jackets", emoji: "🧥", description: "Statement pieces, all-over prints", votes: 556 },
  { id: "tank-tops", label: "Tank Tops", emoji: "🎽", description: "Summer essentials, gym to street", votes: 298 },
];

// Platform stats
export const platformStats = {
  totalDesigns: 247,
  totalPreorders: 1843,
  totalCommunityMembers: 12400,
  designsInProduction: 18,
  citiesServed: 42,
  happyCustomers: 890,
};
