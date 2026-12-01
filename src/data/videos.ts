export type VideoItem = {
  title: string;
  description: string;
  poster?: string;
} & ({ kind: "youtube"; id: string } | { kind: "file"; src: string });

// Add published videos here. The gallery and the first three homepage screens share this list.
export const videos: VideoItem[] = [];

export function videoPoster(video: VideoItem): string | undefined {
  return video.poster || (video.kind === "youtube" ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` : undefined);
}
