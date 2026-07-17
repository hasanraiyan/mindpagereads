import Link from "next/link";
import { getAllBooks, getAllCategories, getFeaturedBooks } from "@/lib/books";
import { FEATURED_VIDEOS, CHANNEL_INFO } from "@/lib/youtube";
import { BookCard } from "@/components/books/BookCard";
import { YouTubeEmbed } from "@/components/videos/YouTubeEmbed";
import { NewsletterBanner } from "@/components/monetization/NewsletterBanner";
import { AffiliateDisclaimer } from "@/components/monetization/AffiliateDisclaimer";
import {
  BookOpen,
  Youtube,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Brain,
  Code,
  Zap,
  CheckCircle,
} from "lucide-react";

export default function HomePage() {
  const featuredBooks = getFeaturedBooks();
  const categories = getAllCategories();
  const allBooks = getAllBooks();

  const iconMap: Record<string, React.ReactNode> = {
    Sparkles: <Sparkles className="w-5 h-5 text-amber-500" />,
    Zap: <Zap className="w-5 h-5 text-amber-400" />,
    TrendingUp: <TrendingUp className="w-5 h-5 text-emerald-500" />,
    Code: <Code className="w-5 h-5 text-cyan-500" />,
    Brain: <Brain className="w-5 h-5 text-purple-500" />,
    BookOpen: <BookOpen className="w-5 h-5 text-blue-500" />,
  };

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 border-b border-slate-200 dark:border-slate-800/80 bg-gradient-to-b from-emerald-50/50 via-white to-white dark:from-slate-900/50 dark:via-slate-950 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold border border-emerald-300 dark:border-emerald-800 shadow-sm">
              <Youtube className="w-4 h-4 text-red-600 fill-current" />
              <span>Official Hub for MindpageReads Channel</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Read Smarter. <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500">
                Learn Faster with Visual Summaries.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
              Distilled book notes, actionable takeaways, and animated summaries covering personal development, financial wisdom, focus, and software engineering.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/books"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Explore Book Summaries</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={CHANNEL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm shadow-lg shadow-red-600/20 transition-all flex items-center gap-2"
              >
                <Youtube className="w-4 h-4 fill-current" />
                <span>Watch on YouTube</span>
              </a>
            </div>

            {/* Quick Channel Stats Banner */}
            <div className="pt-8 flex items-center justify-center gap-8 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/60 dark:border-slate-800/60 max-w-lg mx-auto">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>High-Impact Takeaways</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Amazon & Audible Direct Links</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Handpicked Notes</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Featured Book Summaries
            </h2>
          </div>
          <Link
            href="/books"
            className="hidden sm:flex items-center gap-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <span>View All ({allBooks.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredBooks.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>

        <AffiliateDisclaimer />
      </section>

      {/* Category Explorer Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
            Explore Topics & Mental Models
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Browse summarized books categorized by topics that accelerate learning and professional growth.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/60 transition-colors">
                  {iconMap[cat.iconName] || <BookOpen className="w-5 h-5 text-emerald-500" />}
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-xs text-slate-400">
                    {cat.count} {cat.count === 1 ? "summary" : "summaries"}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest YouTube Videos Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-red-500 text-xs font-semibold uppercase tracking-wider mb-1">
                <Youtube className="w-4 h-4 fill-current" />
                <span>MindpageReads Video Channel</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Animated Summaries & Video Notes
              </h2>
            </div>
            <a
              href={CHANNEL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-xs transition-colors flex items-center gap-2"
            >
              <Youtube className="w-4 h-4 fill-current" />
              <span>Subscribe on YouTube</span>
            </a>
          </div>

          {/* Featured Embed Player */}
          {FEATURED_VIDEOS.length > 0 && (
            <YouTubeEmbed
              youtubeId={FEATURED_VIDEOS[0].id}
              title={FEATURED_VIDEOS[0].title}
              subtitle={FEATURED_VIDEOS[0].description}
            />
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NewsletterBanner />
      </section>
    </div>
  );
}
