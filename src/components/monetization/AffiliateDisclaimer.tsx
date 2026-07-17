import { Info, ShieldAlert } from "lucide-react";

export function AffiliateDisclaimer() {
  return (
    <div className="my-8 p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/50 text-slate-700 dark:text-slate-300 text-xs leading-relaxed flex items-start gap-3">
      <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-slate-900 dark:text-amber-200">
          Affiliate Disclosure:
        </span>{" "}
        When you purchase books or audiobooks through links on MindpageReads, we may earn an affiliate commission at no extra cost to you. This supports our channel and allows us to continue making visual summaries and free educational content.
      </div>
    </div>
  );
}
