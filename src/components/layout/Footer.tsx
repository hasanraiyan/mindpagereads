import Link from "next/link";
import { BookOpen, Youtube, ExternalLink, ShieldCheck } from "lucide-react";
import { CHANNEL_INFO } from "@/lib/youtube";
import { FooterNewsletterForm } from "./FooterNewsletterForm";

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm transition-colors mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white">
                Mindpage<span className="text-emerald-600 dark:text-emerald-400">Reads</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              High-yielding animated book summaries, key mental models, and software developer principles distilled for curious minds.
            </p>
            <div className="pt-2">
              <a
                href={CHANNEL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
              >
                <Youtube className="w-4 h-4 fill-current" />
                <span>Visit YouTube Channel</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900 dark:text-white text-xs tracking-wider uppercase">
              Explore Content
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/books" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  All Book Summaries
                </Link>
              </li>
              <li>
                <Link href="/videos" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  YouTube Animated Videos
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  Browse by Categories
                </Link>
              </li>
              <li>
                <Link href="/categories/software-engineering" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  Software Engineering Reads
                </Link>
              </li>
            </ul>
          </div>

          {/* Transparency & Disclosure */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900 dark:text-white text-xs tracking-wider uppercase">
              Disclosure & Policy
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/disclaimer" className="hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Affiliate Disclosure</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  About MindpageReads
                </Link>
              </li>
            </ul>
            <p className="text-[11px] leading-tight text-slate-400 dark:text-slate-500 pt-1">
              MindpageReads is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
            </p>
          </div>

          {/* Newsletter / Stay Connected */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900 dark:text-white text-xs tracking-wider uppercase">
              Weekly Newsletter
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Get 1-minute key takeaways and book recommendations delivered directly to your inbox.
            </p>
            <FooterNewsletterForm />
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} MindpageReads. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with Next.js, TypeScript & Software Engineering best practices.
          </p>
        </div>
      </div>
    </footer>
  );
}
