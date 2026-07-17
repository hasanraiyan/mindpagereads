import { constructMetadata } from "@/lib/seo";
import { ShieldCheck, Info } from "lucide-react";

export const metadata = constructMetadata({
  title: "Affiliate Monetization & FTC Disclaimer",
  description: "Affiliate disclosure policy for MindpageReads — Amazon Associates program compliance and referral links details.",
});

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>Affiliate Policy & Disclosure</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Monetization & Transparency Policy
        </h1>
      </div>

      <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 space-y-6 text-sm leading-relaxed">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-900 dark:text-white block mb-1">Amazon Associates Statement:</strong>
            MindpageReads is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and affiliated websites.
          </div>
        </div>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">How Affiliate Links Work</h2>
        <p>
          Throughout this website, you will find direct links to books and audiobooks on retailers such as Amazon and Audible. If you click on one of these links and purchase a book or start a trial, MindpageReads may earn a small referral commission at <strong>no additional cost to you</strong>.
        </p>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">Our Editorial Integrity</h2>
        <p>
          We only recommend books that we have personally reviewed, summarized, or evaluated as offering high value to our community. Affiliate partnerships never influence our ratings, summaries, or editorial opinions.
        </p>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">Contact Information</h2>
        <p>
          If you have any questions regarding our affiliate relationships, FTC compliance, or book coverage, feel free to connect with us via our official YouTube channel at{" "}
          <a href="https://www.youtube.com/@MindpageReads" target="_blank" rel="noopener noreferrer" className="text-emerald-600 underline">
            @MindpageReads
          </a>.
        </p>
      </div>
    </div>
  );
}
