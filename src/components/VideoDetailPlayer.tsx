"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  title: string;
  poster?: string;
  src?: string;
  youtubeId?: string;
};

export default function VideoDetailPlayer({ title, poster, src, youtubeId }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);

  const show = useCallback(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    setOpen(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true;
          void videoRef.current.play();
        }
      });
    }
  }, []);

  useEffect(() => {
    if (window.location.hash === "#watch") show();
  }, [show]);

  function close() {
    dialogRef.current?.close();
  }

  function handleClose() {
    videoRef.current?.pause();
    setOpen(false);
    if (window.location.hash === "#watch") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  return <>
    <button className="video-detail-player video-detail-open" type="button" onClick={show} aria-label={`عرض فيديو ${title} بحجم كبير`}>
      {poster && <img src={poster} alt="" />}
      <span className="video-detail-open-icon" aria-hidden="true">▶</span>
      <span className="video-detail-open-label">شاهد الفيديو</span>
    </button>
    <dialog ref={dialogRef} className="video-detail-dialog" aria-label={title} onClose={handleClose} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <button className="video-detail-close" type="button" onClick={close} aria-label="إغلاق الفيديو">×</button>
      <div className="video-detail-dialog-frame">
        {youtubeId
          ? open && <iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          : <video ref={videoRef} controls playsInline preload="metadata" poster={poster} src={src} aria-label={title} />}
      </div>
    </dialog>
  </>;
}
