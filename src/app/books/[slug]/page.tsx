import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getBookBySlug, getAllBooks } from "@/lib/books";
import { constructMetadata, generateBookJsonLd } from "@/lib/seo";
import { AffiliateButtons } from "@/components/books/AffiliateButtons";
import { YouTubeEmbed } from "@/components/videos/YouTubeEmbed";
import { AffiliateDisclaimer } from "@/components/monetization/AffiliateDisclaimer";
import { BookCard } from "@/components/books/BookCard";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  Star,
  Clock,
  Calendar,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  BookOpen,
  ArrowLeft,
  Share2,
} from "lucide-react";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const books = getAllBooks();
  return books.map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const book = getBookBySlug(params.slug);
  if (!book) return {};

  return constructMetadata({
    title: `${book.title} Summary & Key Takeaways`,
    description: book.summary,
    image: book.coverImage,
    type: "article",
  });
}

export default function BookSummaryPage({ params }: PageProps) {
  const book = getBookBySlug(params.slug);

  if (!book) {
    notFound();
  }

  const jsonLd = generateBookJsonLd(book);
  const allBooks = getAllBooks();
  const relatedBooks = allBooks
    .filter((b) => b.slug !== book.slug && (b.category === book.category || b.tags.some((t) => book.tags.includes(t))))
    .slice(0, 2);

  return (
    <>
      {/* Inject Structured Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Breadcrumb & Back Button */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/books" className="hover:text-emerald-600 dark:hover:text-emerald-400">
              Books
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 dark:text-white font-medium truncate max-w-[180px]">
              {book.title}
            </span>
          </div>

          <Link
            href="/books"
            className="hidden sm:inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to library</span>
          </Link>
        </div>

        {/* Book Header Hero */}
        <div className="bg-slate-50 dark:bg-slate-900/60 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6 shadow-sm">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
            {/* Cover Image Container */}
            <div className="relative w-44 h-64 shrink-0 mx-auto md:mx-0 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 bg-slate-200 dark:bg-slate-800">
              <Image
                src={book.coverImage}
                alt={`Book cover of ${book.title}`}
                fill
                priority
                className="object-cover"
                sizes="200px"
              />
            </div>

            {/* Book Details */}
            <div className="flex-1 space-y-4 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  {book.category}
                </span>

                <div className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800/50">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{book.rating} / 5.0</span>
                </div>

                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 px-2.5 py-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{book.readingTime}</span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
                {book.title}
              </h1>

              {book.subtitle && (
                <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300">
                  {book.subtitle}
                </p>
              )}

              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Author: <strong className="text-slate-800 dark:text-slate-200">{book.author}</strong>
              </p>

              {/* Affiliate Monetization Buy Buttons */}
              <div className="pt-2 flex justify-center md:justify-start">
                <AffiliateButtons links={book.affiliateLinks} title={book.title} size="md" />
              </div>
            </div>
          </div>

          {/* Key Takeaways Highlight Box */}
          {book.keyTakeaways && book.keyTakeaways.length > 0 && (
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-emerald-500/30 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Executive Summary & Key Takeaways</span>
              </div>
              <ul className="space-y-2.5">
                {book.keyTakeaways.map((takeaway, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Embedded YouTube Video Summary */}
        {book.youtubeId && (
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-500" />
              <span>Watch MindpageReads Animated Video Summary</span>
            </h2>
            <YouTubeEmbed
              youtubeId={book.youtubeId}
              title={`${book.title} - MindpageReads Animated Summary`}
              coverImage={book.coverImage}
            />
          </div>
        )}

        {/* Full Markdown Summary Content */}
        <div className="prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 prose-headings:text-slate-900 dark:prose-headings:text-white prose-a:text-emerald-600 dark:prose-a:text-emerald-400 prose-img:rounded-2xl">
          <MDXRemote source={book.content} />
        </div>

        {/* Mid/Footer Affiliate Buy Section */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Ready to read or listen to {book.title}?
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Support MindpageReads by purchasing the full book or listening on Audible using the links below:
          </p>
          <AffiliateButtons links={book.affiliateLinks} title={book.title} size="lg" />
        </div>

        <AffiliateDisclaimer />

        {/* Related Books Section */}
        {relatedBooks.length > 0 && (
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Related Book Summaries
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedBooks.map((b) => (
                <BookCard key={b.slug} book={b} compact />
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
