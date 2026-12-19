import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { venueDirectionsUrl, venueMapEmbedUrl } from "@/lib/wedding";
import { weddingCopy, type Language } from "@/lib/wedding-copy";

export function WeddingVenueMap({ language }: { language: Language }) {
  const text = weddingCopy[language].venue;
  return <section id="venue" className="section venue-map-section" lang={language} aria-label="Wedding venue">
    <MapPin className="botanical-flourish" size={28} strokeWidth={1} />
    <p className="eyebrow">{text.eyebrow}</p>
    <h2 className="section-title">{text.title}</h2>
    <p className="section-copy">{text.address}</p>
    <div className="venue-map-shell">
      <iframe
        title={text.mapTitle}
        src={venueMapEmbedUrl(language)}
        width="760" height="360" allowFullScreen loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
    <Button variant="outline" asChild><a href={venueDirectionsUrl()} target="_blank" rel="noreferrer"><MapPin /> {text.directions} <ArrowUpRight /></a></Button>
  </section>;
}
