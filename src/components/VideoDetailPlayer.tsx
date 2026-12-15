"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  title: string;
  poster?: string;
  src?: string;
  embedUrl?: string;
  autoOpenFromHash?: boolean;
};

export default function VideoDetailPlayer({ title, poster, src, embedUrl, autoOpenFromHash = true }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const show = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    triggerRef.current?.focus({ preventScroll: true });
    dialog.showModal();
    setOpen(true);
  }, []);

  useEffect(() => {
    if (autoOpenFromHash && window.location.hash === "#watch") show();
  }, [autoOpenFromHash, show]);

  function close() {
    dialogRef.current?.close();
  }

  function handleClose() {
    videoRef.current?.pause();
    setOpen(false);
    if (autoOpenFromHash && window.location.hash === "#watch") {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    triggerRef.current?.focus({ preventScroll: true });
  }

  return <>
    <button ref={triggerRef} id={autoOpenFromHash ? "watch" : undefined} className="video-detail-player video-detail-open" type="button"
      onClick={show} aria-haspopup="dialog" aria-label={`عرض فيديو ${title} بحجم كبير`}>
      {poster && <img src={poster} alt="" />}
      <span className="video-detail-open-icon" aria-hidden="true">▶</span>
      <span className="video-detail-open-label">مشاهدة الفيديو</span>
    </button>
    <dialog ref={dialogRef} className="video-detail-dialog" aria-label={title} onClose={handleClose} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <button className="video-detail-close" type="button" onClick={close} aria-label="إغلاق الفيديو">×</button>
      <div className="video-detail-dialog-frame">
        {embedUrl
          ? open && <iframe src={embedUrl} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          : open && <video ref={videoRef} controls autoPlay playsInline preload="none" poster={poster} src={src} aria-label={title} />}
      </div>
    </dialog>
  </>;
}
