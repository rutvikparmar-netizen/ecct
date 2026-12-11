"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shows the YouTube thumbnail until the visitor presses play, then swaps in the
 * privacy-enhanced player. Nothing from YouTube loads before that click.
 */
export function VideoFacade({
  id,
  title,
  vertical = false,
  className,
}: {
  id: string;
  title: string;
  vertical?: boolean;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={cn(
        "bg-brand-900 group relative overflow-hidden rounded-[2rem]",
        vertical ? "aspect-[9/16]" : "aspect-video",
        className,
      )}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="focus-visible:ring-brand-300 absolute inset-0 cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-inset"
          aria-label={`Play video: ${title}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes={vertical ? "360px" : "(min-width: 1024px) 800px, 100vw"}
            className="object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
          <span className="bg-brand-900/25 group-hover:bg-brand-900/10 absolute inset-0 transition-colors duration-500" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="text-brand-600 grid size-18 place-items-center rounded-full bg-white shadow-xl transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
