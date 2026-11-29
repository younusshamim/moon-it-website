/** A course video resolved for display (id parsed, orientation decided). */
export type ShowcaseVideo = {
  key: string;
  youtubeId: string;
  youtubeUrl: string;
  title: string;
  label?: string;
  vertical: boolean;
  thumbnail: string;
};
