import { notFound } from "next/navigation";
import { getBooksByCategory, getAllCategories } from "@/lib/books";
import { BookCard } from "@/components/books/BookCard";
import { constructMetadata } from "@/lib/seo";
import { AffiliateDisclaimer } from "@/components/monetization/AffiliateDisclaimer";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const categories = getAllCategories();
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) return {};

  return constructMetadata({
    title: `${category.name} Book Summaries`,
    description: category.description,
  });
}

export default function CategoryPage({ params }: PageProps) {
  const books = getBooksByCategory(params.slug);
  const categories = getAllCategories();
  const category = categories.find((c) => c.slug === params.slug);

  if (!category && books.length === 0) {
    notFound();
  }

  const categoryName = category ? category.name : params.slug.replace(/-/g, " ");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <Link
          href="/categories"
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Categories</span>
        </Link>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight capitalize">
          {categoryName} Book Summaries
        </h1>

        {category && (
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            {category.description}
          </p>
        )}
      </div>

      {books.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {books.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm text-slate-500">No summaries listed in this category yet.</p>
          <Link
            href="/books"
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-block"
          >
            Browse All Books
          </Link>
        </div>
      )}

      <AffiliateDisclaimer />
    </div>
  );
}
