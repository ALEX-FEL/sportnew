import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import Hls from 'hls.js';

export interface PlayerHandle {
  seek: (t: number) => void;
  video: () => HTMLVideoElement | null;
}

interface Props {
  src: string;
  live?: boolean;
  onTime?: (t: number) => void;
}

const RATES = [0.25, 0.5, 1];

const Player = forwardRef<PlayerHandle, Props>(function Player({ src, live, onTime }, ref) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [rate, setRate] = useState(1);
  const [error, setError] = useState<string | null>(null);

  useImperativeHandle(ref, () => ({
    seek: (t) => {
      const v = videoRef.current;
      if (v) {
        v.currentTime = Math.max(0, t);
        v.play().catch(() => undefined);
      }
    },
    video: () => videoRef.current,
  }));

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let hls: Hls | null = null;
    if (Hls.isSupported()) {
      hls = new Hls({ lowLatencyMode: true });
      hls.loadSource(src);
      hls.attachMedia(v);
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) setError('Le flux ne répond pas. Vérifiez la connexion du site ou réessayez.');
      });
    } else if (v.canPlayType('application/vnd.apple.mpegurl')) {
      v.src = src;
    }
    return () => hls?.destroy();
  }, [src]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = rate;
  }, [rate]);

  const step = (frames: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = Math.max(0, v.currentTime + frames / 25);
  };

  return (
    <div className="player">
      <div className="player-frame">
        <video
          ref={videoRef}
          muted
          playsInline
          controls
          onTimeUpdate={(e) => onTime?.(e.currentTarget.currentTime)}
          aria-label="Lecteur vidéo du match"
        />
        {live && <span className="live-pill">En direct</span>}
        {error && <p className="player-error" role="alert">{error}</p>}
      </div>
      <div className="player-tools" role="toolbar" aria-label="Outils de revue">
        <div className="seg" role="group" aria-label="Vitesse de lecture">
          {RATES.map((r) => (
            <button key={r} aria-pressed={rate === r} onClick={() => setRate(r)}>
              {r === 1 ? 'Normal' : `×${r}`}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Image par image">
          <button onClick={() => step(-1)} aria-label="Image précédente">‹ Image</button>
          <button onClick={() => step(1)} aria-label="Image suivante">Image ›</button>
        </div>
      </div>
    </div>
  );
});

export default Player;
