import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { venueDirectionsUrl, wedding } from "@/lib/wedding";
import { weddingCopy, type Language } from "@/lib/wedding-copy";
import poruwaVenue from "@/assets/poruwa-venue.webp";
import { weddingAssetUrl } from "@/lib/wedding-assets";

export function WeddingVenueMap({ language }: { language: Language }) {
  const text = weddingCopy[language].venue;
  const [showMap, setShowMap] = useState(false);
  const [message, setMessage] = useState<"noKey" | "preview" | null>(null);
  const key = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY'];
  const channel = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID'];
  const params = new URLSearchParams({
    key: key ?? "", q: `place_id:${wedding.venuePlaceId}`, zoom: "16",
    language, region: "LK", channel: channel ?? "",
    solution_id: "gmp_git_agentskills_v1",
  });
  return <section id="venue" className="section venue-map-section" lang={language} aria-label="Wedding venue">
    <MapPin className="botanical-flourish" size={28} strokeWidth={1} />
    <p className="eyebrow">{text.eyebrow}</p>
    <h2 className="section-title">{text.title}</h2>
    <p className="section-copy">{text.address}</p>
    <div className="venue-map-shell">
      {showMap ? <iframe
        title="Asliya Regency wedding venue on Google Maps"
        src={`https://www.google.com/maps/embed/v1/place?${params}`}
        width="760" height="360" allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      /> : <div className="venue-map-placeholder">
        <img className="venue-garden-art" src={weddingAssetUrl({ url: poruwaVenue })} alt="පොල් මල් සහ සමන් පිච්ච මලින් සැරසූ, දෙපසින් පොල්තෙල් පහන් සහිත සාම්ප්‍රදායික මහනුවර පෝරුවක සිතුවමක්" width={1609} height={977} loading="lazy" />
        <div className="venue-map-prompt">
        <p><MapPin size={18} strokeWidth={1.25} /> {text.prompt}</p>
        <Button variant="outline" onClick={() => {
          const host = window.location.hostname;
          if (!key) { setMessage("noKey"); return; }
          if (host === "localhost" || host === "127.0.0.1" || host.includes("-devserver-")) {
            setMessage("preview");
            return;
          }
          setShowMap(true);
        }}><MapPin /> {text.showMap}</Button>
        {message && <p role="status">{text[message]}</p>}
        </div>
      </div>}
    </div>
    <Button variant="outline" asChild><a href={venueDirectionsUrl()} target="_blank" rel="noreferrer"><MapPin /> {text.directions} <ArrowUpRight /></a></Button>
  </section>;
}