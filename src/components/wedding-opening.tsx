import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitch } from "@/components/language-switch";
import { MusicToggle } from "@/components/wedding-music";
import { weddingCopy, type Language } from "@/lib/wedding-copy";

type OpeningProps = {
  image: string;
  video?: string;
  language: Language;
  onLanguageChange: (language: Language) => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onOpen: () => void;
};

export function WeddingOpening({ image, video, language, onLanguageChange, musicPlaying, onToggleMusic, onOpen }: OpeningProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const copy = weddingCopy[language];
  const text = copy.opening;
  // The garden scene moves gently unless the guest has asked their device for reduced motion.
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (preference.matches) videoRef.current?.pause();
      else void videoRef.current?.play().catch(() => {});
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, [video]);
  return (
    <main className="wedding-opening" lang={language}>
      <img className="opening-surround" src={image} alt="" aria-hidden="true" />
      <div className="opening-portrait">
      <img className="opening-scene" src={image} alt="A jasmine-draped ivory wedding scroll in a light-green Sri Lankan garden" width={1008} height={1792} fetchPriority="high" />
      {video && <video ref={videoRef} className="opening-scene opening-video" src={video} poster={image} muted loop playsInline preload="auto" aria-hidden="true" />}
      <MusicToggle className="opening-music" playing={musicPlaying} labels={copy.music} onToggle={onToggleMusic} />
      <div className="opening-heading" key={language}>
        {text.shri && <p className="opening-shri">{text.shri}</p>}
        <h1 className="opening-title">{text.title}</h1>
        <p className="opening-eyebrow">{text.eyebrow}</p>
        <p className="opening-names">{text.bride}<span>{text.and}</span>{text.groom}</p>
        <div className="opening-rule" />
        <p className="opening-date">{text.date}<span>{text.weekday}</span></p>
      </div>
      <div className="opening-action">
        <Button variant="invitation" size="lg" className="opening-open" onClick={onOpen}>{text.open} <ArrowRight size={17} /></Button>
      </div>
      <LanguageSwitch className="opening-language" language={language} onChange={onLanguageChange} />
      </div>
    </main>
  );
}
