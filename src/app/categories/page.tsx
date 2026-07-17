import Link from "next/link";
import { getAllCategories } from "@/lib/books";
import { constructMetadata } from "@/lib/seo";
import { BookOpen, Sparkles, Zap, TrendingUp, Code, Brain, ArrowRight } from "lucide-react";

export const metadata = constructMetadata({
  title: "Browse Book Categories",
  description: "Explore book summaries categorized by Self-Improvement, Productivity, Finance, Software Engineering, Psychology, and Creativity.",
});

export default function CategoriesPage() {
  const categories = getAllCategories();

  const iconMap: Record<string, React.ReactNode> = {
    Sparkles: <Sparkles className="w-6 h-6 text-amber-500" />,
    Zap: <Zap className="w-6 h-6 text-amber-400" />,
    TrendingUp: <TrendingUp className="w-6 h-6 text-emerald-500" />,
    Code: <Code className="w-6 h-6 text-cyan-500" />,
    Brain: <Brain className="w-6 h-6 text-purple-500" />,
    BookOpen: <BookOpen className="w-6 h-6 text-blue-500" />,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Explore Book Categories
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
          Discover high-impact book notes structured by learning domains and disciplines.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/categories/${cat.slug}`}
            className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/60 transition-colors">
                  {iconMap[cat.iconName] || <BookOpen className="w-6 h-6 text-emerald-500" />}
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {cat.count} {cat.count === 1 ? "Book" : "Books"}
                </span>
              </div>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {cat.name}
              </h2>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {cat.description}
              </p>
            </div>

            <div className="pt-2 flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span>View Summaries</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
