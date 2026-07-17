import { getAllBooks, getAllCategories, getAllTags } from "@/lib/books";
import { BooksDirectory } from "@/components/books/BooksDirectory";
import { constructMetadata } from "@/lib/seo";
import { AffiliateDisclaimer } from "@/components/monetization/AffiliateDisclaimer";

export const metadata = constructMetadata({
  title: "Book Summaries Library",
  description: "Browse distilled book summaries, action steps, and key takeaways across business, mindset, productivity, and software engineering.",
});

export default function BooksPage() {
  const books = getAllBooks();
  const categories = getAllCategories();
  const tags = getAllTags();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Book Summaries Library
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
          Explore structured notes, animated video summaries, and affiliate buy links for top books.
        </p>
      </div>

      <BooksDirectory initialBooks={books} categories={categories} tags={tags} />

      <AffiliateDisclaimer />
    </div>
  );
}
