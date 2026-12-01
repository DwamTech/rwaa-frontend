type VideoItem = {
  title: string;
  description: string;
  poster?: string;
} & ({ kind: "youtube"; id: string } | { kind: "file"; src: string });

// Add published videos here; the page switches from its empty state to the gallery automatically.
const videos: VideoItem[] = [];

export default function VideosGallery() {
  return <div className="videos-library">
    <div className="videos-library-heading">
      <span className="section-kicker">مكتبة المرئيات</span>
      <h2>قصص ومعرفة تُروى بالصورة</h2>
      <p>مساحة تجمع إنتاج رواء المرئي في مكان واحد.</p>
    </div>
    {videos.length > 0 ? <div className="videos-gallery">
      {videos.map((video) => <article className="video-item" key={`${video.kind}-${video.kind === "youtube" ? video.id : video.src}`}>
        <div className="video-frame">
          {video.kind === "youtube"
            ? <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            : <video controls preload="metadata" poster={video.poster} src={video.src} aria-label={video.title} />}
        </div>
        <h3>{video.title}</h3>
        <p>{video.description}</p>
      </article>)}
    </div> : <div className="videos-empty-state" role="status">
      <span className="videos-empty-icon" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><rect x="6" y="12" width="52" height="40" rx="12" stroke="currentColor" strokeWidth="2"/><path d="m27 23 14 9-14 9V23Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg></span>
      <h3>قريبًا على شاشة رواء</h3>
      <p>نعمل على تجهيز محتوى مرئي يشارككم قصصًا ومعارف للأسرة. ستظهر الفيديوهات هنا فور نشرها.</p>
    </div>}
  </div>;
}
