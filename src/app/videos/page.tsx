import { FEATURED_VIDEOS, CHANNEL_INFO } from "@/lib/youtube";
import { YouTubeEmbed } from "@/components/videos/YouTubeEmbed";
import { constructMetadata } from "@/lib/seo";
import { Youtube, ExternalLink, BookOpen, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "YouTube Animated Video Summaries",
  description: "Watch animated book summaries, visual key takeaways, and mental models from the @MindpageReads YouTube channel.",
});

export default function VideosPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Video Channel Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/30 text-red-400 text-xs font-semibold border border-red-500/30">
              <Youtube className="w-4 h-4 fill-current text-red-500" />
              <span>{CHANNEL_INFO.handle}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Visual Animated Summaries
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              {CHANNEL_INFO.description}
            </p>
          </div>

          <div>
            <a
              href={CHANNEL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-all shadow-lg shadow-red-600/30 inline-flex items-center gap-2"
            >
              <Youtube className="w-5 h-5 fill-current" />
              <span>Subscribe on YouTube</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>
          </div>
        </div>
      </div>

      {/* Video Cards Grid */}
      <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-500" />
            <span>Latest Animated Video Uploads</span>
          </h2>
          <span className="text-xs text-slate-500">{FEATURED_VIDEOS.length} Videos</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURED_VIDEOS.map((video) => (
            <div
              key={video.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="p-4">
                <YouTubeEmbed youtubeId={video.id} title={video.title} />
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                  {video.description}
                </p>
              </div>

              {video.bookSlug && (
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">
                    Read corresponding book summary notes:
                  </span>
                  <Link
                    href={`/books/${video.bookSlug}`}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors inline-flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Summary</span>
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
