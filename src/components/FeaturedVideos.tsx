"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { useState } from "react";
import { aiVideos, videoPoster, type AiVideo } from "@/data/aiVideos";
import { VideoDialog } from "@/components/AiVideosShowcase";
import { cn } from "@/lib/utils";

const PICKS = ["kanimaya", "ira-ep1", "what-if-clocks"];

export function FeaturedVideos() {
  const [active, setActive] = useState<AiVideo | null>(null);
  const picks = PICKS.map((id) => aiVideos.find((v) => v.id === id)).filter(
    (v): v is AiVideo => Boolean(v),
  );

  return (
    <div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5">
        {picks.map((v, i) => (
          <li key={v.id} className={cn(i === 0 && "col-span-2")}>
            <button
              type="button"
              onClick={() => setActive(v)}
              className="group block w-full text-left"
            >
              <span className="block overflow-hidden rounded-lg bg-tint">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={videoPoster(v)}
                  alt=""
                  fetchPriority={i === 0 ? "high" : "auto"}
                  className={cn(
                    "w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]",
                    i === 0 ? "aspect-video" : "aspect-[4/5]",
                  )}
                />
              </span>
              <span className="mt-2 flex items-start gap-1.5 text-sm font-bold leading-snug text-ink group-hover:text-accent">
                <Play className="mt-[3px] h-3 w-3 shrink-0" fill="currentColor" aria-hidden />
                <span>{v.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Link
        href="/ai-videos"
        className="mt-3 inline-block text-sm text-soft underline-offset-4 hover:text-accent hover:underline"
      >
        All {aiVideos.length} AI videos
      </Link>
      <VideoDialog video={active} onClose={() => setActive(null)} />
    </div>
  );
}
