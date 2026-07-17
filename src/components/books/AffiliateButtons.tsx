import { AffiliateLinks } from "@/types";
import { ShoppingBag, Headphones, BookOpen, ExternalLink } from "lucide-react";

interface AffiliateButtonsProps {
  links: AffiliateLinks;
  title: string;
  size?: "sm" | "md" | "lg";
}

export function AffiliateButtons({ links, title, size = "md" }: AffiliateButtonsProps) {
  const paddingClasses = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-base font-semibold",
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {links.amazon && (
        <a
          href={links.amazon}
          target="_blank"
          rel="sponsored nofollow noopener"
          className={`inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-medium transition-all shadow-sm hover:shadow-md ${paddingClasses[size]}`}
          title={`Buy ${title} on Amazon`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Buy on Amazon</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
        </a>
      )}

      {links.audible && (
        <a
          href={links.audible}
          target="_blank"
          rel="sponsored nofollow noopener"
          className={`inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-amber-400 font-medium transition-all shadow-sm border border-slate-700 ${paddingClasses[size]}`}
          title={`Listen to ${title} on Audible`}
        >
          <Headphones className="w-4 h-4 text-amber-400" />
          <span>Listen on Audible</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
        </a>
      )}
    </div>
  );
}
