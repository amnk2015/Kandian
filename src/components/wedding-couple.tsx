import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WeddingCouple({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (preference.matches) ref.current?.pause();
      else void ref.current?.play().catch(() => {});
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, [src]);
  return <div className="couple-film">
    <video ref={ref} src={src} poster={poster} muted playsInline preload="auto" aria-label="Ekmini and Isuru walking together in traditional Kandyan wedding attire" onPlay={() => { setPlaying(true); setEnded(false); }} onPause={() => setPlaying(false)} onEnded={() => { setPlaying(false); setEnded(true); }} onError={() => setUnavailable(true)} />
    <Button className="couple-film-control" variant="outline" size="sm" disabled={unavailable} onClick={() => {
      const video = ref.current;
      if (!video) return;
      if (playing) video.pause();
      else {
        if (ended) video.currentTime = 0;
        void video.play().catch(() => {});
      }
    }}>{playing ? <Pause /> : ended ? <RotateCcw /> : <Play />}{playing ? "Pause animation" : ended ? "Replay animation" : "Play animation"}</Button>
    {unavailable && <p className="couple-film-error" role="status">Animation unavailable. Please refresh to try again.</p>}
  </div>;
}