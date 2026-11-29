"use client";

import { useMemo, useState } from "react";
import FormSubmittedModal from "@/components/modals/form-submitted-modal";
import { cn } from "@/lib/utils";
import AdmissionFormModal from "../../course/admission-form-modal/admission-form-modal";
import type { ShowcaseVideo } from "./types";
import VideoCard from "./video-card";
import VideoPlayerModal from "./video-player-modal";

const ALL = "__all__";
/** Videos shown before the "show more" button (featured + 5 cards). */
const INITIAL_COUNT = 6;

type PropsTypes = {
  videos: ShowcaseVideo[];
  courseId: string;
};

const CourseVideosGallery = ({ videos, courseId }: PropsTypes) => {
  const [activeLabel, setActiveLabel] = useState(ALL);
  const [showAll, setShowAll] = useState(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [submittedOpen, setSubmittedOpen] = useState(false);

  // Labels in first-seen order, so editors control chip order via video order
  const labels = useMemo(
    () => [
      ...new Set(
        videos.map((video) => video.label).filter((l): l is string => !!l),
      ),
    ],
    [videos],
  );

  const filtered =
    activeLabel === ALL
      ? videos
      : videos.filter((video) => video.label === activeLabel);
  // The player playlist matches the on-screen order of the current filter
  const play = (video: ShowcaseVideo) =>
    setPlaying(filtered.findIndex((item) => item.key === video.key));

  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);
  const [featured, ...rest] = visible;

  const openAdmission = () => {
    setPlaying(null);
    setAdmissionOpen(true);
  };

  return (
    <>
      {labels.length > 1 && (
        <div
          role="tablist"
          aria-label="ভিডিওর ধরন"
          className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {[ALL, ...labels].map((label) => {
            const active = activeLabel === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveLabel(label);
                  setShowAll(false);
                }}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition-all duration-300",
                  active
                    ? "border-transparent bg-gradient-to-r from-primary-lighter to-primary text-primary-foreground shadow-md"
                    : "border-muted bg-background2 text-foreground hover:border-primary hover:text-primary",
                )}
              >
                {label === ALL ? "সব ভিডিও" : label}
              </button>
            );
          })}
        </div>
      )}

      {featured && (
        <div
          className={cn(
            "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3",
            !rest.length && "mx-auto max-w-4xl sm:grid-cols-1 lg:grid-cols-1",
          )}
        >
          <VideoCard
            video={featured}
            featured
            onPlay={() => play(featured)}
            className={cn(rest.length && "sm:col-span-2 lg:row-span-2")}
          />
          {rest.map((video) => (
            <VideoCard
              key={video.key}
              video={video}
              onPlay={() => play(video)}
            />
          ))}
        </div>
      )}

      {filtered.length > INITIAL_COUNT && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            className="rounded-full border border-primary px-6 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {showAll
              ? "কম দেখুন"
              : `আরও ভিডিও দেখুন (${filtered.length - INITIAL_COUNT})`}
          </button>
        </div>
      )}

      <VideoPlayerModal
        videos={filtered}
        index={playing}
        setIndex={setPlaying}
        onEnroll={openAdmission}
      />
      <AdmissionFormModal
        isOpen={admissionOpen}
        setIsOpen={setAdmissionOpen}
        setSubmittedModal={setSubmittedOpen}
        initialCourseId={courseId}
      />
      <FormSubmittedModal isOpen={submittedOpen} setIsOpen={setSubmittedOpen} />
    </>
  );
};

export default CourseVideosGallery;
