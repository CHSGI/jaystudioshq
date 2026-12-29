import { useEffect, useRef, useState } from 'react';
import { useMediaQuery, useReducedMotion } from '../hooks/useAnimations';

// Silent preview loop layered over a cover image.
// Desktop (hover-capable): plays while `hovered`. Touch: plays while mostly in view.
// Never plays under prefers-reduced-motion. preload="none" + src only once near the
// viewport, so nothing downloads until the loop is actually needed.
export default function PreviewVideo({ src, hovered = false, className = '' }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();
  const canHover = useMediaQuery('(hover: hover)');

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
        setInView(entry.intersectionRatio >= 0.6);
      },
      { threshold: [0, 0.6], rootMargin: '200px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldPlay = near && !reduced && (canHover ? hovered : inView);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (shouldPlay) video.play().catch(() => {}); // autoplay can be refused; the cover stays
    else video.pause();
  }, [shouldPlay]);

  return (
    <video
      ref={ref}
      className={`preview-video${playing ? ' is-playing' : ''} ${className}`.trim()}
      src={near ? src : undefined}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
  );
}
