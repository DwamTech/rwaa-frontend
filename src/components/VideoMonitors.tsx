import { monitorPlaceholders, monitorPreviewVideo, videos, videoPoster } from "@/data/videos";

export default function VideoMonitors() {
  return <div className="home-video-monitors">
    {[0, 1, 2].map((index) => {
      const video = videos[index];
      const poster = video ? videoPoster(video) || monitorPlaceholders[index] : monitorPlaceholders[index];
      const href = video ? `/videos/${video.slug}/#watch` : `/videos/screen-${index + 1}/#watch`;
      const preview = video?.preview || (video?.kind === "file" ? video.src : monitorPreviewVideo);
      return <a className={`home-video-monitor home-video-monitor-${index + 1}`} href={href} aria-label={video ? `عرض صفحة فيديو ${video.title}` : `عرض صفحة الشاشة ${index + 1} قيد الإعداد`} key={index}>
        <div className="home-video-monitor-frame">
          <div className="home-video-monitor-screen">
            {preview ? <video src={preview} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" /> : <img className="home-video-monitor-preview" src={poster} alt="" loading="lazy" />}
            {video && <span className="home-video-monitor-play"><svg viewBox="0 0 32 32" fill="none"><path d="m12 7 15 9-15 9V7Z" fill="currentColor" /></svg></span>}
            {video && <span className="home-video-monitor-caption">{video.title}</span>}
          </div>
        </div>
        <span className="home-video-monitor-neck" />
        <span className="home-video-monitor-base" />
      </a>;
    })}
  </div>;
}
