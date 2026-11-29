import { PlayIcon } from "@sanity/icons";
import { createElement } from "react";
import { defineField, defineType } from "sanity";
import {
  getYoutubeId,
  getYoutubeThumbnail,
  isYoutubeShort,
} from "../../../lib/utils/youtube";

export const courseVideo = defineType({
  name: "courseVideo",
  title: "Course Video",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "youtubeUrl",
      title: "YouTube URL",
      type: "url",
      description:
        "Any YouTube link — normal video, youtu.be, Shorts or live. Example: https://www.youtube.com/shorts/abc123XYZ00",
      validation: (rule) =>
        rule.required().custom((url) => {
          if (!url) return true;
          return getYoutubeId(url) ? true : "This is not a valid YouTube link";
        }),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: 'Shown under the video, e.g. "স্টুডেন্ট রিভিউ – রাকিব".',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: "label",
      title: "Video Type / Label",
      type: "string",
      description:
        'Any short tag, e.g. "স্টুডেন্ট রিভিউ", "ক্লাস অ্যাক্টিভিটি", "ডেমো ক্লাস", "সাকসেস স্টোরি". Use the same spelling for the same type — labels become filter buttons on the page.',
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "isVertical",
      title: "Vertical video (9:16)",
      type: "boolean",
      description:
        "Shorts links are detected automatically. Tick only for a vertical video uploaded as a normal YouTube video.",
      initialValue: false,
    }),
    defineField({
      name: "thumbnail",
      title: "Custom Thumbnail (optional)",
      type: "image",
      options: { hotspot: true },
      description: "Leave empty to use the YouTube thumbnail.",
    }),
  ],
  preview: {
    select: {
      title: "title",
      label: "label",
      url: "youtubeUrl",
      isVertical: "isVertical",
      thumbnail: "thumbnail",
    },
    prepare({ title, label, url, isVertical, thumbnail }) {
      const id = url ? getYoutubeId(url) : null;
      const vertical = isVertical || (url && isYoutubeShort(url));
      const subtitle = [label, vertical ? "Shorts / vertical" : null]
        .filter(Boolean)
        .join(" · ");

      return {
        title: title || "Untitled video",
        subtitle,
        media:
          thumbnail ??
          (id
            ? createElement("img", {
                src: getYoutubeThumbnail(id),
                alt: "",
                style: { objectFit: "cover", width: "100%", height: "100%" },
              })
            : PlayIcon),
      };
    },
  },
});
