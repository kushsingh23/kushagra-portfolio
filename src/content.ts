/**
 * HOW TO ADD VIDEOS:
 * 1. Drop your video files (.mp4) and poster images (.jpg/.png) into the `/public/videos/...` folders.
 * 2. Update this `content.ts` file with the new file paths, titles, and tags.
 */

export type VideoType = 'local' | 'youtube' | 'instagram';

export interface VideoItem {
  id: string;
  type: VideoType;
  title: string;
  poster: string;
  src?: string; // For local
  youtubeUrl?: string; // For youtube
  instagramUrl?: string; // For instagram
  aspectRatio?: '9:16' | '16:9';
  tags?: string[];
}

export interface Category {
  key: string;
  label: string;
  items: VideoItem[];
}

export interface ToolItem {
  name: string;
  logoSrc?: string;
  url?: string;
}

export interface AboutCard {
  title: string;
  text: string;
  disclaimer?: string;
}

export const tools: ToolItem[] = [
  { name: "Higgsfield" },
  { name: "Kling" },
  { name: "VEO" },
  { name: "NanoBanana" },
  { name: "Seedream" },
  { name: "Hailuo" },
  { name: "Sora" }
];

export const aboutCards: AboutCard[] = [
  {
    title: "Creator + Prompt Engineer",
    text: "Content Creator & Prompt Engineer (Independent, Warsaw). I started content creation as a technical sandbox to test social algorithms, then evolved into a specialized creator through iterative experimentation. I build high‑fidelity AI video/image workflows and manage multiple channels with systematic testing."
  },
  {
    title: "Performance",
    text: "15M views on my personal account in the last 3 months. ~250M total views across all channels and platforms in the last 3 months. My content is engineered to stop the scroll and perform with the algorithm.",
    disclaimer: "View stats are self‑reported."
  },
  {
    title: "Tech + DevOps Background",
    text: "IT student pursuing a Bachelor’s in Computer Systems (Warsaw), focused on DevOps Engineering, Software Development, and Systems Administration. Comfortable with Docker, Git, Linux, Bash, and automation workflows (including n8n). I bridge creative execution with technical systems thinking."
  }
];

export const categories: Category[] = [
  {
    key: "cinematic",
    label: "Cinematic",
    items: [
      { id: "c1", type: "instagram", title: "", instagramUrl: "https://www.instagram.com/reel/DUsbo2TCK3t/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", poster: "/videos/Cinematic/mycinematic1.jpg", aspectRatio: "9:16" },
      { id: "c2", type: "instagram", title: "", instagramUrl: "https://www.instagram.com/reel/DUDtaccCKiI/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", poster: "/videos/Cinematic/mycinematic3.jpg", aspectRatio: "9:16" },
      { id: "c3", type: "instagram", title: "", instagramUrl: "https://www.instagram.com/reel/DUGeKMdiIgb/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", poster: "/videos/Cinematic/mycinematic2.jpg", aspectRatio: "9:16" },
    ]
  },
  {
    key: "ugc",
    label: "UGC",
    items: [
      { id: "u1", type: "local", title: "", src: "/videos/UGC/myugc1.mp4", poster: "/videos/UGC/myugc1.jpg", aspectRatio: "9:16" },
      { id: "u2", type: "local", title: "", src: "/videos/UGC/myugc2.mp4", poster: "/videos/UGC/myugc1.jpg", aspectRatio: "9:16" },
      { id: "u3", type: "local", title: "", src: "/videos/UGC/myugc3.mp4", poster: "/videos/UGC/myugc2.jpg", aspectRatio: "9:16" },
      { id: "u4", type: "local", title: "", src: "/videos/UGC/myugc7.mp4", poster: "/videos/UGC/myugc2.jpg", aspectRatio: "9:16" },
    ]
  },
  {
    key: "funny-trends",
    label: "Funny Trends",
    items: [
      { id: "f1", type: "instagram", title: "", instagramUrl: "https://www.instagram.com/reel/DSFN-9HCCWZ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", poster: "/videos/FunnyTrends/myfunnytrends1.jpg", aspectRatio: "9:16" },
      { id: "f2", type: "instagram", title: "", instagramUrl: "https://www.instagram.com/reel/DR1lDDaCMdd/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", poster: "/videos/FunnyTrends/myfunnytrends2.jpg", aspectRatio: "9:16" },
      { id: "f3", type: "instagram", title: "", instagramUrl: "https://www.instagram.com/reel/DRg-8CVCKS6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", poster: "/videos/FunnyTrends/myfunnytrends3.jpg", aspectRatio: "9:16" },
    ]
  },
  {
    key: "ai-influencer",
    label: "AI Influencer",
    items: [
      { id: "a1", type: "instagram", title: "", instagramUrl: "https://www.instagram.com/reel/DU78AyFCGE-/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", poster: "/videos/Influencer/aiinfluencer1.jpg", aspectRatio: "9:16" },
      { id: "a2", type: "instagram", title: "", instagramUrl: "https://www.instagram.com/reel/DURZlRQDHn_/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", poster: "/videos/Influencer/aiinfluencer1.jpg", aspectRatio: "9:16" },
      { id: "a3", type: "instagram", title: "", instagramUrl: "https://www.instagram.com/reel/DUcudxqjMKB/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", poster: "/videos/Influencer/aiinfluencer1.jpg", aspectRatio: "9:16" },
    ]
  }
];
