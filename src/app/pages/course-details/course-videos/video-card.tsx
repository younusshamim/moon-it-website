import Image from "next/image";
import { FaPlay, FaYoutube } from "react-icons/fa6";
import { cn } from "@/lib/utils";
import type { ShowcaseVideo } from "./types";

type PropsTypes = {
  video: ShowcaseVideo;
  onPlay: () => void;
  featured?: boolean;
  className?: string;
};

const VideoCard = ({ video, onPlay, featured, className }: PropsTypes) => {
  const { vertical } = video;

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`ভিডিও দেখুন: ${video.title}`}
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-2xl border border-muted bg-background2 text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[hsla(var(--primary),0.4)] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-foreground-dark/10">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 66vw, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Bottom shade keeps overlaid text readable on any thumbnail */}
        <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-colors duration-300 group-hover:from-black/80" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {video.label && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
              {video.label}
            </span>
          )}
          {vertical && (
            <span className="flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
              <FaYoutube aria-hidden="true" /> Shorts
            </span>
          )}
        </div>

        <span
          className={cn(
            "absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-r from-primary-lighter to-primary text-primary-foreground shadow-lg ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110",
            featured ? "h-16 w-16 lg:h-20 lg:w-20" : "h-12 w-12",
          )}
        >
          <FaPlay
            className={cn(
              "ml-1",
              featured ? "text-xl lg:text-2xl" : "text-base",
            )}
          />
        </span>

        {/* The featured card carries its title on the image */}
        {featured && (
          <p className="absolute inset-x-0 bottom-0 line-clamp-2 p-3 text-lg font-bold leading-snug text-white lg:p-5 lg:text-2xl">
            {video.title}
          </p>
        )}
      </div>

      {!featured && (
        <p className="line-clamp-2 px-4 py-3 text-[15px] font-bold leading-snug text-foreground-dark transition-colors duration-300 group-hover:text-primary">
          {video.title}
        </p>
      )}
    </button>
  );
};

export default VideoCard;
