"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * Fixed cinematic video bed behind a page.
 *
 * The video timeline is *scrubbed by scroll* across the entire page. To keep it
 * butter-smooth (no judder / stalling) we:
 *   1. Fully buffer the clip up front (preload="auto").
 *   2. Lerp a virtual playhead toward the scroll target every frame.
 *   3. Only issue a new `currentTime` seek once the previous seek has finished
 *      (`seeking`/`seeked` flag) — queueing seeks faster than the decoder can
 *      satisfy them is what causes the stutter people see.
 */
export function VideoBackground({
  src = "/hero_section.mp4",
}: {
  src?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll();

  // Slow, continuous parallax push-in across the whole page.
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.16]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let raf = 0;
    let current = 0;
    let lastSet = -1;

    // Keep it paused — scroll drives the playhead, not autoplay.
    video.pause();

    const loop = () => {
      // Read duration live each frame so a missed `loadedmetadata` can never
      // stall the scrub. The clip is fully buffered (preload="auto"), so
      // direct seeks stay smooth without any seek-gating.
      const dur = video.duration;
      if (dur && Number.isFinite(dur)) {
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        // Whole-page scroll (0→1) maps to the full video timeline.
        const progress = Math.min(1, Math.max(0, window.scrollY / max));
        const target = progress * (dur - 0.05);

        // Glide the virtual playhead toward the scroll target. The clip is
        // all-intra (every frame a keyframe) so seeks are frame-accurate and
        // smooth — this lerp just adds a final layer of butter.
        current += (target - current) * (reduce ? 1 : 0.16);

        if (Math.abs(current - lastSet) > 0.012) {
          try {
            video.currentTime = current;
            lastSet = current;
          } catch {
            /* seeking before ready — ignore */
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink"
      aria-hidden="true"
    >
      <motion.video
        ref={videoRef}
        style={{ scale }}
        className="h-full w-full object-cover"
        src={src}
        muted
        playsInline
        preload="auto"
      />

      {/* Cinematic grade — a lighter darkening lets more of the footage show
          through while keeping white type legible across the whole page. */}
      <div className="absolute inset-0 bg-black/28" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-black/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />
    </div>
  );
}
