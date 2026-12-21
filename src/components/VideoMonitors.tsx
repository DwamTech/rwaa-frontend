import { videoPresentation, type Video } from "@/lib/cms/content";
import { visualPlayback } from "@/lib/cms/video-source";
import PreviewVideo from "./PreviewVideo";

export default function VideoMonitors({ videos = [] }: { videos?: Video[] }) {
  return <div className="home-video-monitors">
    {[0, 1, 2].map((index) => {
      const video = videos[index];
      const playback = video ? visualPlayback(video) : null;
      const presentation = video ? videoPresentation(video) : null;
      const className = `home-video-monitor home-video-monitor-${index + 1}`;
      const frame = <>
        <div className="home-video-monitor-frame">
          <div className="home-video-monitor-screen">
            <PreviewVideo src={playback?.file} poster={playback?.poster} showPlay={Boolean(video)} autoPlayOnTouch={Boolean(video)} />
          </div>
        </div>
        <span className="home-video-monitor-neck" />
        <span className="home-video-monitor-base" />
        {presentation && <span className="home-video-monitor-title">{presentation.title}</span>}
      </>;
      return video && presentation ? <a className={className} href={`/videos/${video.id}/#watch`} aria-label={`عرض فيديو ${presentation.title}`} key={video.id}>{frame}</a>
        : <div className={className} aria-hidden="true" key={index}>{frame}</div>;
    })}
  </div>;
}
