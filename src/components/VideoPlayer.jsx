import { useState } from 'react';
import { mediaUrl } from '../lib/media';

// Poster + play button; the MP4 is only requested once the visitor presses play.
export default function VideoPlayer({ src, poster, w, h, caption }) {
  const [started, setStarted] = useState(false);
  const portrait = h > w;

  return (
    <figure className={`video-player${portrait ? ' is-portrait' : ''}`}>
      <div className="video-player-frame" style={{ aspectRatio: `${w} / ${h}` }}>
        {started ? (
          <video src={mediaUrl(src)} poster={mediaUrl(poster)} controls autoPlay playsInline preload="auto" />
        ) : (
          <button type="button" className="video-player-start" onClick={() => setStarted(true)} aria-label={`Play ${caption || 'video'}`}>
            <img src={mediaUrl(poster)} alt="" width={w} height={h} loading="lazy" decoding="async" />
            <span className="video-player-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" /></svg>
            </span>
          </button>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
