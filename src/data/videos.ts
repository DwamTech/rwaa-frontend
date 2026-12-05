export type VideoItem = {
  slug: string;
  title: string;
  description: string;
  poster?: string;
  preview?: string;
} & ({ kind: "youtube"; id: string } | { kind: "file"; src: string });

// Add published videos here. The gallery and the first three homepage screens share this list.
export const videos: VideoItem[] = [];

export const monitorPlaceholders = ["/vision-family-reading-covered.webp", "/vision-family-reading-covered.webp", "/vision-family-reading-covered.webp"];
export const monitorPreviewVideo = "/videos/family-preview.mp4";
export const monitorPreviewTitle = "لحظات القراءة مع الأسرة";

export function videoPoster(video: VideoItem): string | undefined {
  return video.poster || (video.kind === "youtube" ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` : undefined);
}
