"use client";

import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  aiVideoCategories,
  aiVideos,
  videoPoster,
  videoSrc,
  type AiVideo,
  type AiVideoCategory,
} from "@/data/aiVideos";
import { FilterChips } from "@/components/FilterChips";
import { cn } from "@/lib/utils";

export function AiVideosShowcase() {
  const [category, setCategory] = useState<AiVideoCategory | "All">("All");
  const [active, setActive] = useState<AiVideo | null>(null);

  const groups = aiVideoCategories
    .filter((c) => category === "All" || c === category)
    .map((c) => ({ name: c, list: aiVideos.filter((v) => v.category === c) }))
    .filter((g) => g.list.length > 0);

  return (
    <>
      <FilterChips
        label="Video type"
        options={["All", ...aiVideoCategories]}
        value={category}
        onChange={setCategory}
      />

      {groups.length === 0 ? (
        <p className="mt-12 text-soft">No videos here yet.</p>
      ) : (
        <div className="mt-12 space-y-16">
          {groups.map((g) => (
            <section key={g.name} aria-labelledby={`vid-${slug(g.name)}`}>
              <h2
                id={`vid-${slug(g.name)}`}
                className="mb-6 font-display text-2xl font-extrabold tracking-tight"
              >
                {g.name}{" "}
                <span className="font-sans text-base font-normal text-soft">
                  ({g.list.length})
                </span>
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
                {g.list.map((v) => (
                  <li
                    key={v.id}
                    className={cn(v.landscape && "col-span-2")}
                  >
                    <VideoCard video={v} onOpen={() => setActive(v)} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <VideoDialog video={active} onClose={() => setActive(null)} />
    </>
  );
}

export function VideoCard({
  video,
  onOpen,
}: {
  video: AiVideo;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full text-left"
    >
      <span
        className={cn(
          "relative block overflow-hidden rounded-lg bg-tint",
          video.landscape ? "aspect-video" : "aspect-[9/16]",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={videoPoster(video)}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded bg-black/75 px-2 py-1 text-xs font-bold text-white">
          <Play className="h-3 w-3" fill="currentColor" aria-hidden />
          {video.duration}
        </span>
      </span>
      {video.client ? (
        <span className="mt-3 block text-sm text-soft">{video.client}</span>
      ) : null}
      <span
        className={cn(
          "block font-bold leading-snug text-ink group-hover:text-accent",
          video.client ? "mt-0.5" : "mt-3",
        )}
      >
        {video.title}
      </span>
      <span className="sr-only">, play video</span>
    </button>
  );
}

export function VideoDialog({
  video,
  onClose,
}: {
  video: AiVideo | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (video && !el.open) el.showModal();
    if (!video && el.open) el.close();
  }, [video]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="video-title"
      className={cn(
        "m-auto w-[calc(100%-2rem)] rounded-xl border border-line bg-bg p-0 text-ink",
        video?.landscape ? "max-w-4xl" : "max-w-[min(420px,calc((100dvh-10rem)*9/16))]",
      )}
    >
      {video ? (
        <div className="p-3 sm:p-4">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm text-soft">
                {video.client ?? video.category} · {video.duration}
              </p>
              <h2 id="video-title" className="font-display text-lg font-extrabold leading-snug">
                {video.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <div
            className={cn(
              "overflow-hidden rounded-lg bg-black",
              video.landscape ? "aspect-video" : "aspect-[9/16]",
            )}
          >
            {video.embedUrl ? (
              <iframe
                src={video.embedUrl}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <video
                key={video.id}
                src={videoSrc(video)}
                poster={videoPoster(video)}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full"
              >
                Your browser can&apos;t play this video.
              </video>
            )}
          </div>
          <p className="mt-3 text-sm text-soft">{video.description}</p>
        </div>
      ) : null}
    </dialog>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
