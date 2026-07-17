import Link from "next/link";
import Image from "next/image";
import { Book } from "@/types";
import { Star, Clock, ArrowRight, ShoppingBag, Youtube } from "lucide-react";

interface BookCardProps {
  book: Book;
  compact?: boolean;
}

export function BookCard({ book, compact = false }: BookCardProps) {
  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
      {/* Top Banner Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />

      <div className="p-5 flex-1 flex flex-col md:flex-row gap-5">
        {/* Cover Image */}
        <div className="relative w-full md:w-36 h-48 md:h-52 shrink-0 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-md group-hover:scale-[1.02] transition-transform duration-300">
          <Image
            src={book.coverImage}
            alt={`Cover of ${book.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 150px"
          />
          {book.youtubeId && (
            <div className="absolute top-2 right-2 bg-red-600/90 text-white p-1.5 rounded-full shadow-md backdrop-blur-sm">
              <Youtube className="w-3.5 h-3.5" />
            </div>
          )}
        </div>

        {/* Content Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            {/* Category & Rating */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
                {book.category}
              </span>
              <div className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{book.rating}</span>
              </div>
            </div>

            {/* Title & Author */}
            <Link href={`/books/${book.slug}`}>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                {book.title}
              </h3>
            </Link>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              by <span className="text-slate-700 dark:text-slate-300">{book.author}</span>
            </p>

            {/* Summary Excerpt */}
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-3">
              {book.summary}
            </p>

            {/* Key Takeaways snippet */}
            {!compact && book.keyTakeaways && book.keyTakeaways.length > 0 && (
              <div className="mb-4 bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
                  Top Key Takeaway
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-medium line-clamp-1">
                  • {book.keyTakeaways[0]}
                </p>
              </div>
            )}
          </div>

          {/* Footer Card Row */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 mt-auto">
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{book.readingTime}</span>
            </div>

            <div className="flex items-center gap-2">
              {book.affiliateLinks.amazon && (
                <a
                  href={book.affiliateLinks.amazon}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900 transition-colors flex items-center gap-1"
                  title="Buy on Amazon"
                >
                  <ShoppingBag className="w-3 h-3" />
                  <span>Amazon</span>
                </a>
              )}
              <Link
                href={`/books/${book.slug}`}
                className="px-3 py-1 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors flex items-center gap-1 shadow-sm"
              >
                <span>Read Summary</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
