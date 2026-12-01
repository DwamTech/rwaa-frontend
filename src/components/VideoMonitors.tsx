import { videos, videoPoster } from "@/data/videos";

const placeholderPosters = ["/family-together.webp", "/videos-hero.webp", "/about-family-room.webp"];

export default function VideoMonitors() {
  return <div className="home-video-monitors" aria-hidden="true">
    {[0, 1, 2].map((index) => {
      const video = videos[index];
      const poster = video ? videoPoster(video) || placeholderPosters[index] : placeholderPosters[index];
      return <div className={`home-video-monitor home-video-monitor-${index + 1}`} key={index}>
        <div className="home-video-monitor-frame">
          <div className="home-video-monitor-screen">
            <img src={poster} alt="" loading="lazy" />
            {video && <span className="home-video-monitor-play"><svg viewBox="0 0 32 32" fill="none"><path d="m12 7 15 9-15 9V7Z" fill="currentColor" /></svg></span>}
            {video && <span className="home-video-monitor-caption">{video.title}</span>}
          </div>
        </div>
        <span className="home-video-monitor-neck" />
        <span className="home-video-monitor-base" />
      </div>;
    })}
  </div>;
}
