"use client";

import { useState } from "react";
import { Mail, Sparkles, CheckCircle2 } from "lucide-react";

export function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-850 to-emerald-950 p-8 md:p-12 text-white shadow-2xl border border-emerald-500/20 my-12">
      {/* Glow decorative effects */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>MindpageReads Weekly Digest</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Get 1-Minute Book Takeaways Delivered Weekly
        </h2>

        <p className="text-slate-300 text-sm leading-relaxed max-w-2xl mx-auto">
          Join readers, software engineers, and lifelong learners. Receive distilled action steps, new MindpageReads video summaries, and top book recommendations directly in your inbox.
        </p>

        {submitted ? (
          <div className="p-4 rounded-xl bg-emerald-900/60 border border-emerald-500/50 text-emerald-200 inline-flex items-center gap-2 text-sm font-semibold animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Thank you for subscribing! Check your email for welcome summaries.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto pt-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 font-semibold text-sm rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shadow-lg shadow-emerald-500/20 whitespace-nowrap"
            >
              Get Free Book Notes
            </button>
          </form>
        )}

        <p className="text-[11px] text-slate-400">
          Zero spam. Unsubscribe anytime in one click.
        </p>
      </div>
    </div>
  );
}
