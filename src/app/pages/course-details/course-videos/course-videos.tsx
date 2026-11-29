import Container from "@/components/container";
import GradientText from "@/components/gradient-text";
import {
  getYoutubeId,
  getYoutubeThumbnail,
  isYoutubeShort,
} from "@/lib/utils/youtube";
import type { Course } from "@/types/course";
import CourseVideosGallery from "./course-videos-gallery";
import type { ShowcaseVideo } from "./types";

const toShowcaseVideos = (course: Course): ShowcaseVideo[] =>
  (course.videos ?? []).flatMap((video) => {
    const youtubeId = getYoutubeId(video.youtubeUrl);
    if (!youtubeId || !video.title) return [];
    return [
      {
        key: video._key,
        youtubeId,
        youtubeUrl: video.youtubeUrl,
        title: video.title,
        label: video.label?.trim() || undefined,
        vertical: !!video.isVertical || isYoutubeShort(video.youtubeUrl),
        thumbnail: video.thumbnail ?? getYoutubeThumbnail(youtubeId),
      },
    ];
  });

const CourseVideos = ({ course }: { course: Course }) => {
  const videos = toShowcaseVideos(course);
  if (!videos.length) return null;

  return (
    <section className="py-12">
      <Container>
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-foreground-dark lg:text-4xl">
            কোর্সের <GradientText>ভিডিও</GradientText>
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            ক্লাস, স্টুডেন্টদের অভিজ্ঞতা আর শেখার পরিবেশ নিজের চোখে দেখুন
          </p>
        </div>

        <CourseVideosGallery videos={videos} courseId={course.id} />
      </Container>
    </section>
  );
};

export default CourseVideos;
