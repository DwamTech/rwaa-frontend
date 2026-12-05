import { monitorPlaceholders, monitorPreviewTitle, monitorPreviewVideo, videos, videoPoster } from "@/data/videos";

export default function VideoMonitors() {
  return <div className="home-video-monitors">
    {[0, 1, 2].map((index) => {
      const video = videos[index];
      const poster = video ? videoPoster(video) || monitorPlaceholders[index] : monitorPlaceholders[index];
      const href = video ? `/videos/${video.slug}/#watch` : `/videos/screen-${index + 1}/#watch`;
      const preview = video?.preview || (video?.kind === "file" ? video.src : monitorPreviewVideo);
      const title = video?.title || monitorPreviewTitle;
      return <a className={`home-video-monitor home-video-monitor-${index + 1}`} href={href} aria-label={`عرض فيديو ${title}`} key={index}>
        <div className="home-video-monitor-frame">
          <div className="home-video-monitor-screen">
            {preview ? <video src={preview} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" /> : <img className="home-video-monitor-preview" src={poster} alt="" loading="lazy" />}
            <span className="home-video-monitor-play"><svg viewBox="0 0 32 32" fill="none"><path d="m12 7 15 9-15 9V7Z" fill="currentColor" /></svg></span>
          </div>
        </div>
        <span className="home-video-monitor-neck" />
        <span className="home-video-monitor-base" />
        <span className="home-video-monitor-title">{title}</span>
      </a>;
    })}
  </div>;
}
