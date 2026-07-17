import { YouTubeVideo } from "@/types";

export const CHANNEL_INFO = {
  name: "MindpageReads",
  handle: "@MindpageReads",
  youtubeUrl: "https://www.youtube.com/@MindpageReads",
  description: "Visual animated book summaries, key takeaways, and deep mental models for curious readers and software developers.",
  subscriberCountText: "Join thousands of active readers",
};

export const FEATURED_VIDEOS: YouTubeVideo[] = [
  {
    id: "Q1M8-0E8y3k",
    title: "Atomic Habits - How 1% Changes Change Everything",
    description: "Animated book summary of Atomic Habits by James Clear. Learn how habit loops, environmental cues, and identity shifts change behavior.",
    thumbnailUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2024-01-15",
    duration: "10:24",
    bookSlug: "atomic-habits",
  },
  {
    id: "vLqTfR6G3sU",
    title: "Deep Work - How to Focus in a Distracted World",
    description: "Visual summary of Cal Newport's Deep Work rules and cognitive focus rituals.",
    thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2024-02-10",
    duration: "09:45",
    bookSlug: "deep-work",
  },
  {
    id: "tr32P4m2Zms",
    title: "The Psychology of Money - Timeless Wealth Mindset",
    description: "Exploring Morgan Housel's timeless lessons on luck, compounding, and financial behavior.",
    thumbnailUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2024-03-01",
    duration: "12:15",
    bookSlug: "psychology-of-money",
  },
  {
    id: "2XyA43k-M2E",
    title: "The Pragmatic Programmer - Software Developer Lessons",
    description: "DRY, Orthogonality, Broken Windows, and ETC principles summarized for developers.",
    thumbnailUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2024-03-20",
    duration: "11:30",
    bookSlug: "pragmatic-programmer",
  },
];
