import { constructMetadata } from "@/lib/seo";
import { CHANNEL_INFO } from "@/lib/youtube";
import { Youtube, ExternalLink, BookOpen, Sparkles, Code, Target, ShieldCheck } from "lucide-react";

export const metadata = constructMetadata({
  title: "About MindpageReads",
  description: "Learn about MindpageReads — curated animated book summaries, key mental models, and practical takeaways for lifelong readers and developers.",
});

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Title Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
          <span>Welcome to MindpageReads</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Visual Book Summaries for Curious Minds
        </h1>

        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          MindpageReads transforms complex non-fiction bestsellers into concise, actionable mental models, visual animated videos, and structured book notes.
        </p>
      </div>

      {/* Pillars Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="p-3 w-fit rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">High-Yield Takeaways</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            We extract core insights so you can grasp the key arguments of a 300-page book in under 10 minutes.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="p-3 w-fit rounded-xl bg-red-100 dark:bg-red-950/80 text-red-600 dark:text-red-400">
            <Youtube className="w-5 h-5 fill-current" />
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">Animated YouTube Summaries</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Engaging visual illustrations bring concepts to life and help retain key mental models effortlessly.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="p-3 w-fit rounded-xl bg-cyan-100 dark:bg-cyan-950/80 text-cyan-600 dark:text-cyan-400">
            <Code className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">Developer Principles</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Engineered with SOLID, clean architecture, and performance best practices for fast, clean browsing.
          </p>
        </div>
      </div>

      {/* YouTube Channel Banner */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <h2 className="text-2xl font-bold">Join the MindpageReads Community</h2>
          <p className="text-xs text-slate-300 max-w-md">
            Subscribe to our official YouTube channel for brand-new visual book animated summaries published regularly.
          </p>
        </div>

        <a
          href={CHANNEL_INFO.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-all flex items-center gap-2 shrink-0 shadow-lg shadow-red-600/30"
        >
          <Youtube className="w-4 h-4 fill-current" />
          <span>Visit @MindpageReads</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>
      </div>
    </div>
  );
}
