import { cmsMedia, externalLink } from "./api";
import type { Video } from "./content";

export function videoEmbed(input: string | null | undefined) {
  const safe = externalLink(input);
  if (!safe) return undefined;
  const url = new URL(safe);

  const youtube = url.hostname === "youtu.be" ? url.pathname.split("/")[1]
    : ["youtube.com", "www.youtube.com", "m.youtube.com", "www.youtube-nocookie.com"].includes(url.hostname)
      ? url.searchParams.get("v") ?? /^\/(?:embed|shorts|live)\/([^/]+)\/?$/.exec(url.pathname)?.[1]
      : undefined;
  if (youtube && /^[A-Za-z0-9_-]{11}$/.test(youtube)) {
    return `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1`;
  }

  const vimeo = ["vimeo.com", "www.vimeo.com"].includes(url.hostname)
    ? /^\/(\d+)(?:\/([A-Za-z0-9]+))?\/?$/.exec(url.pathname)
    : url.hostname === "player.vimeo.com" ? /^\/video\/(\d+)\/?$/.exec(url.pathname) : null;
  if (!vimeo) return undefined;

  const params = new URLSearchParams({ autoplay: "1", dnt: "1" });
  const unlisted = vimeo[2] ?? url.searchParams.get("h");
  if (unlisted && /^[A-Za-z0-9]+$/.test(unlisted)) params.set("h", unlisted);
  return `https://player.vimeo.com/video/${vimeo[1]}?${params}`;
}

export function isVideoFile(url: string) {
  const { pathname } = new URL(url);
  return /\.(mp4|webm|ogg|ogv)$/i.test(pathname)
    || /^\/api\/publication-media\/[a-f0-9-]{36}\/?$/i.test(pathname);
}

export function visualPlayback(video: Video) {
  const source = cmsMedia(video.media_url);
  const poster = cmsMedia(video.thumbnail) ?? undefined;
  const embed = video.type === "link" ? videoEmbed(source) : undefined;
  const file = source && (video.type === "upload" || isVideoFile(source)) ? source : undefined;
  return { source, poster, embed, file };
}
