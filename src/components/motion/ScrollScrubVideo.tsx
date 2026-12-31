import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion, useScroll } from 'motion/react';

interface ScrollScrubVideoProps {
  /** URL of a real muted, optimized MP4/WebM video asset */
  src: string;
  /** Poster image displayed before playback or on reduced-motion / fallback */
  poster?: string;
  /** Accessible description for screen readers */
  label: string;
  className?: string;
}

/**
 * Production-ready scroll-controlled video playback component.
 * Scrolling forward advances the video; scrolling backward reverses it.
 * Falls back cleanly to the poster image under prefers-reduced-motion or load errors.
 */
export const ScrollScrubVideo: React.FC<ScrollScrubVideoProps> = ({
  src,
  poster,
  label,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    if (prefersReduced || hasError) return;
    const video = videoRef.current;
    if (!video) return;

    let rafId = 0;

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (!video.duration || !Number.isFinite(video.duration)) return;
      const targetTime = Math.max(0, Math.min(video.duration, latest * video.duration));
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (Math.abs(video.currentTime - targetTime) > 0.015) {
          try {
            video.currentTime = targetTime;
          } catch {
            // Ignore transient seek errors before metadata finishes buffering
          }
        }
      });
    });

    return () => {
      unsubscribe();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scrollYProgress, prefersReduced, hasError]);

  if (prefersReduced || hasError) {
    return poster ? (
      <div ref={containerRef} className={className}>
        <img src={poster} alt={label} className="w-full h-full object-cover" />
      </div>
    ) : null;
  }

  return (
    <div ref={containerRef} className={className}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="metadata"
        aria-label={label}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
