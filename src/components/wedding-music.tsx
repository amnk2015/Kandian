import { forwardRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

type MusicLabels = { play: string; pause: string };

/** The one audio element for the whole invitation; it stays mounted while the opening gives way to the invitation. */
export const WeddingMusic = forwardRef<HTMLAudioElement, { src: string; onPlayingChange: (playing: boolean) => void; onUnavailable: () => void }>(function WeddingMusic({ src, onPlayingChange, onUnavailable }, ref) {
  return <audio ref={ref} src={src} loop preload="auto" onPlay={() => onPlayingChange(true)} onPause={() => onPlayingChange(false)} onError={() => { onPlayingChange(false); onUnavailable(); }} />;
});

export function MusicToggle({ playing, labels, onToggle, className = "" }: { playing: boolean; labels: MusicLabels; onToggle: () => void; className?: string }) {
  const label = playing ? labels.pause : labels.play;
  return (
    <Button className={`music-toggle ${className}`} variant="outline" size="icon" aria-label={label} title={label} aria-pressed={playing} data-playing={playing} onClick={onToggle}>
      {playing ? <Volume2 /> : <VolumeX />}
    </Button>
  );
}
