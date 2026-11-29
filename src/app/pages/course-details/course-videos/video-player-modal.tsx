"use client";

import { useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import Modal from "@/components/modal";
import PrimaryButton from "@/components/primary-button";
import { cn } from "@/lib/utils";
import { getYoutubeEmbedUrl } from "@/lib/utils/youtube";
import type { ShowcaseVideo } from "./types";

type PropsTypes = {
  videos: ShowcaseVideo[];
  index: number | null;
  setIndex: (index: number | null) => void;
  onEnroll: () => void;
};

const VideoPlayerModal = ({
  videos,
  index,
  setIndex,
  onEnroll,
}: PropsTypes) => {
  const video = index === null ? null : videos[index];
  const hasPrev = index !== null && index > 0;
  const hasNext = index !== null && index < videos.length - 1;

  // Arrow keys step through the playlist while the player is open
  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && index > 0) setIndex(index - 1);
      if (event.key === "ArrowRight" && index < videos.length - 1)
        setIndex(index + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, videos.length, setIndex]);

  const embedUrl = video
    ? getYoutubeEmbedUrl(video.youtubeUrl, window.location.origin)
    : null;

  const navButton =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-muted bg-background2 text-foreground-dark transition-colors hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-30";

  return (
    <Modal
      isOpen={index !== null}
      setIsOpen={(open) => !open && setIndex(null)}
      size={video?.vertical ? undefined : "lg"}
      className={cn("p-3 sm:p-4", video?.vertical && "max-w-[420px]")}
    >
      {video && embedUrl && (
        <div className="flex flex-col gap-3">
          <div
            className={cn(
              "relative mx-auto overflow-hidden rounded-xl bg-black",
              video.vertical
                ? "aspect-[9/16] h-[min(68vh,620px)] max-w-full"
                : "aspect-video w-full",
            )}
          >
            <iframe
              key={video.key}
              className="absolute inset-0 h-full w-full"
              src={embedUrl}
              title={video.title}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              {video.label && (
                <span className="text-xs font-semibold text-primary">
                  {video.label}
                </span>
              )}
              <h3 className="line-clamp-2 text-base font-bold leading-snug text-foreground-dark">
                {video.title}
              </h3>
            </div>

            {videos.length > 1 && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-label="আগের ভিডিও"
                  className={navButton}
                  disabled={!hasPrev}
                  onClick={() => hasPrev && setIndex(index - 1)}
                >
                  <FaChevronLeft />
                </button>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {(index ?? 0) + 1}/{videos.length}
                </span>
                <button
                  type="button"
                  aria-label="পরের ভিডিও"
                  className={navButton}
                  disabled={!hasNext}
                  onClick={() => hasNext && setIndex(index + 1)}
                >
                  <FaChevronRight />
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center gap-3 rounded-xl bg-primary/5 p-3 sm:flex-row sm:justify-between">
            <p className="text-center text-sm font-semibold text-foreground-dark sm:text-left">
              এই কোর্সে ভর্তি হতে চান?
            </p>
            <PrimaryButton
              size="sm"
              className="w-full sm:w-auto"
              onClick={onEnroll}
            >
              এখনই ভর্তি হোন
            </PrimaryButton>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default VideoPlayerModal;
