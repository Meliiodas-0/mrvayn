"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Play } from "lucide-react";
import { projectUi } from "@/data/projects";

/** On-demand media shared by the selected cards and case studies. No MP4 request
 * before a visitor presses Play. Only one preview can play at a time. */
export function ClipPreview({ src, poster, title, label = projectUi.playPreview, posterAlt, describedBy, videoLabel, captions, width = 1280, height = 720 }: {
  src: string;
  poster?: string;
  title: string;
  label?: string;
  posterAlt?: string;
  describedBy?: string;
  videoLabel?: string;
  width?: number;
  height?: number;
  captions?: { src: string; label: string; language: string };
}) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function playFromClick() {
    // Keep playback inside the tap gesture so mobile browsers allow audio.
    flushSync(() => setPlaying(true));
    void videoRef.current?.play().catch(() => {
      // Native controls remain available if the browser blocks playback.
    });
  }

  useEffect(() => {
    if (!playing || !videoRef.current) return;
    const video = videoRef.current;
    video.focus({ preventScroll: true });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    observer.observe(video);
    const pause = () => video.pause();
    const pauseWhenHidden = () => { if (document.hidden) pause(); };
    const pauseForAnother = (event: Event) => {
      if ((event as CustomEvent).detail !== video) pause();
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    document.addEventListener("portfolio:preview-play", pauseForAnother);
    document.addEventListener("portfolio:pause-previews", pause);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      document.removeEventListener("portfolio:preview-play", pauseForAnother);
      document.removeEventListener("portfolio:pause-previews", pause);
    };
  }, [playing]);

  if (failed) {
    return <div role="status" style={{ aspectRatio: width / height }} className="grid place-items-center bg-void p-8 text-center text-sm leading-relaxed text-mist">{projectUi.previewUnavailable}</div>;
  }

  return (
    <div style={{ aspectRatio: width / height }} className="relative w-full overflow-hidden bg-void">
      {playing ? (
        // Silent previews use adjacent descriptions. Full films may provide timed captions.
        // eslint-disable-next-line jsx-a11y/media-has-caption
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          aria-label={videoLabel ?? `${title} preview`}
          aria-describedby={describedBy}
          tabIndex={0}
          controls
          playsInline
          preload="none"
          onPlay={(event) => document.dispatchEvent(new CustomEvent("portfolio:preview-play", { detail: event.currentTarget }))}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        >
          {captions && <track kind="captions" src={captions.src} srcLang={captions.language} label={captions.label} />}
        </video>
      ) : (
        <button onClick={playFromClick} aria-label={`${label}: ${title}`} className="group relative block h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt={posterAlt ?? `${title} preview`} width={width} height={height} loading="lazy" className="h-full w-full object-contain" />
          <span className="absolute inset-0 grid place-items-center bg-black/15 transition-colors group-hover:bg-black/5">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-bone text-void transition-transform group-hover:scale-105 motion-reduce:transform-none sm:h-16 sm:w-16">
              <Play aria-hidden className="ml-1 h-6 w-6 fill-current" />
            </span>
          </span>
          <span className="absolute bottom-3 right-3 bg-black/85 px-3 py-2 text-[11px] text-white sm:bottom-4 sm:right-4 sm:text-xs">{label}</span>
        </button>
      )}
    </div>
  );
}
