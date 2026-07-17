"use client";

import { useState } from "react";
import { Youtube, Play, ExternalLink } from "lucide-react";
import { CHANNEL_INFO } from "@/lib/youtube";

interface YouTubeEmbedProps {
  youtubeId: string;
  title?: string;
  subtitle?: string;
  coverImage?: string;
}

export function YouTubeEmbed({ youtubeId, title, subtitle, coverImage }: YouTubeEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="my-6 rounded-2xl overflow-hidden bg-slate-950 text-white shadow-xl border border-slate-800">
      {/* Title Header */}
      {title && (
        <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-900/60 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Youtube className="w-5 h-5 text-red-500 fill-current" />
            <span className="font-semibold text-sm text-slate-100">{title}</span>
          </div>
          <a
            href={CHANNEL_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 font-medium"
          >
            <span>@MindpageReads</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      {/* Video Container */}
      <div className="relative aspect-video w-full bg-black">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title || "YouTube Video Summary"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <button
            onClick={() => setIsPlaying(true)}
            className="relative w-full h-full group focus:outline-none flex items-center justify-center overflow-hidden"
            aria-label={`Play video: ${title || "MindpageReads Summary"}`}
          >
            {coverImage ? (
              <img
                src={coverImage}
                alt={title || "Video thumbnail"}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
              />
            ) : (
              <img
                src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
                alt={title || "Video thumbnail"}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
              />
            )}
            
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />

            {/* Play Button Icon */}
            <div className="relative z-10 w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-500 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300">
              <Play className="w-7 h-7 fill-current ml-1" />
            </div>

            {subtitle && (
              <div className="absolute bottom-4 left-4 right-4 text-left z-10">
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-red-600 text-white uppercase tracking-wider mb-1 inline-block">
                  MindpageReads Animated Summary
                </span>
                <p className="text-sm font-medium text-slate-200 drop-shadow">{subtitle}</p>
              </div>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
