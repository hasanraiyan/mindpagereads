"use client";

import { useState, useMemo } from "react";
import { Book, CategoryInfo } from "@/types";
import { BookCard } from "./BookCard";
import { SearchBar } from "@/components/search/SearchBar";
import { Search, Filter, Tag, BookOpen } from "lucide-react";

interface BooksDirectoryProps {
  initialBooks: Book[];
  categories: CategoryInfo[];
  tags: { tag: string; count: number }[];
}

export function BooksDirectory({ initialBooks, categories, tags }: BooksDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredBooks = useMemo(() => {
    return initialBooks.filter((book) => {
      // Category filter match
      if (selectedCategory !== "all") {
        const catSlug = book.category.toLowerCase().replace(/\s+/g, "-");
        if (catSlug !== selectedCategory) return false;
      }

      // Tag filter match
      if (selectedTag) {
        if (!book.tags.includes(selectedTag)) return false;
      }

      // Search query match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = book.title.toLowerCase().includes(q);
        const matchesAuthor = book.author.toLowerCase().includes(q);
        const matchesSummary = book.summary.toLowerCase().includes(q);
        const matchesCategory = book.category.toLowerCase().includes(q);
        const matchesTags = book.tags.some((t) => t.toLowerCase().includes(q));
        const matchesTakeaways = book.keyTakeaways?.some((t) => t.toLowerCase().includes(q));

        return matchesTitle || matchesAuthor || matchesSummary || matchesCategory || matchesTags || matchesTakeaways;
      }

      return true;
    });
  }, [initialBooks, searchQuery, selectedCategory, selectedTag]);

  return (
    <div className="space-y-8">
      {/* Search and Filter Bar */}
      <div className="space-y-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSelectedTag(null);
            }}
            className={`px-3 py-1.5 rounded-full font-semibold whitespace-nowrap border transition-colors ${
              selectedCategory === "all" && !selectedTag
                ? "bg-emerald-600 text-white border-emerald-600"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500"
            }`}
          >
            All Categories ({initialBooks.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => {
                setSelectedCategory(cat.slug);
                setSelectedTag(null);
              }}
              className={`px-3 py-1.5 rounded-full font-semibold whitespace-nowrap border transition-colors ${
                selectedCategory === cat.slug && !selectedTag
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500"
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>

        {/* Tag Pills */}
        {tags && tags.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-slate-500">
            <span className="flex items-center gap-1 font-medium text-[11px] text-slate-400 shrink-0">
              <Tag className="w-3 h-3" />
              <span>Tags:</span>
            </span>
            {tags.slice(0, 10).map(({ tag, count }) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                  selectedTag === tag
                    ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                    : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                #{tag} ({count})
              </button>
            ))}
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="text-xs text-red-500 font-semibold underline ml-2"
              >
                Clear Tag Filter
              </button>
            )}
          </div>
        )}
      </div>

      {/* Result Count Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-3">
        <span>
          Showing <strong className="text-slate-900 dark:text-white">{filteredBooks.length}</strong> {filteredBooks.length === 1 ? "book summary" : "book summaries"}
        </span>
        {(searchQuery || selectedCategory !== "all" || selectedTag) && (
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
              setSelectedTag(null);
            }}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Book Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-dashed border-slate-300 dark:border-slate-800 space-y-3">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No book summaries found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Try adjusting your search terms or filter selections to find matching book notes.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
              setSelectedTag(null);
            }}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
          >
            Show All Books
          </button>
        </div>
      )}
    </div>
  );
}
