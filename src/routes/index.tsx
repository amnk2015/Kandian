import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, CalendarDays, Check, Flower2, Copy, Heart, Share2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { calendarFile, countdown, guestFromSearch, invitationStudio, siteUrl, wedding } from "@/lib/wedding";
import music from "@/assets/wedding-music.asset.json";
import { MusicToggle, WeddingMusic } from "@/components/wedding-music";
import { LanguageSwitch } from "@/components/language-switch";
import { weddingCopy, type Language } from "@/lib/wedding-copy";
import greenOpening from "@/assets/jasmine-green-opening.asset.json";
import greenVideo from "@/assets/jasmine-green-loop.asset.json";
import { WeddingOpening } from "@/components/wedding-opening";
import { WeddingVenueMap } from "@/components/wedding-venue-map";
import { FallingPetals } from "@/components/falling-petals";
import { weddingAssetUrl } from "@/lib/wedding-assets";
import couplePortrait from "@/assets/couple-portrait.webp";
import coupleCard from "@/assets/couple-invitation-card.webp";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ekmini & Isuru — Our Wedding" },
    { name: "description", content: "Together with our families, Ekmini and Isuru invite you to celebrate a lifetime of love." },
    { property: "og:title", content: "Ekmini & Isuru — You're invited" },
    { property: "og:description", content: "Join us as we begin our forever. A wedding invitation from Ekmini and Isuru." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${siteUrl}/` },
    { property: "og:image", content: `${siteUrl}/og-image.jpg` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "629" },
    { property: "og:image:alt", content: "Illustrated portrait of Ekmini and Isuru in Kandyan wedding attire" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: `${siteUrl}/og-image.jpg` },
  ] }),
  // Keep the link's own values so the address bar stays as the guest received it; the name is read from them below.
  validateSearch: (search: Record<string, unknown>): { g?: string; to?: string } => {
    const g = search["g"], to = search["to"];
    return { ...(typeof g === "string" ? { g } : {}), ...(typeof to === "string" ? { to } : {}) };
  },
  component: WeddingInvitation,
});

function WeddingInvitation() {
  const guest = guestFromSearch(Route.useSearch());
  const audioRef = useRef<HTMLAudioElement>(null);
  const [language, setLanguage] = useState<Language>("si");
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMessage, setMusicMessage] = useState<"unavailable" | "blocked" | null>(null);
  const [time, setTime] = useState<ReturnType<typeof countdown> | null>(null);
  const copy = weddingCopy[language];
  useEffect(() => {
    const update = () => setTime(countdown(wedding.date, Date.now()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  function downloadCalendar() {
    const url = URL.createObjectURL(new Blob([calendarFile()], { type: "text/calendar;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Ekmini-and-Isuru-wedding.ics";
    anchor.click();
    URL.revokeObjectURL(url);
  }
  // Shared links never carry this guest's name, so whoever receives them gets the plain invitation.
  function invitationUrl() {
    return `${window.location.origin}${window.location.pathname}`;
  }
  async function copyInvitation() {
    try { await navigator.clipboard.writeText(invitationUrl()); setCopied(true); }
    catch { setCopied(false); }
  }
  // Music only ever starts from a guest's tap, as browsers require.
  async function playMusic() {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio.volume = 0.35;
    try { await audio.play(); setMusicMessage(null); }
    catch { setMusicMessage("blocked"); }
  }
  function toggleMusic() {
    const audio = audioRef.current;
    if (audio && !audio.paused) audio.pause();
    else void playMusic();
  }
  function openInvitation() {
    setInvitationOpened(true);
    window.scrollTo({ top: 0, behavior: "instant" });
    void playMusic();
  }
  const guestLine = guest ? copy.guest(guest) : null;
  return (
    <>
      <WeddingMusic ref={audioRef} src={weddingAssetUrl(music)} onPlayingChange={setMusicPlaying} onUnavailable={() => setMusicMessage("unavailable")} />
      {musicMessage && <p className="music-status" role="status" lang={language}>{copy.music[musicMessage]}</p>}
      <FallingPetals />
      {!invitationOpened ? <WeddingOpening image={weddingAssetUrl(greenOpening)} video={weddingAssetUrl(greenVideo)} language={language} onLanguageChange={setLanguage} musicPlaying={musicPlaying} onToggleMusic={toggleMusic} onOpen={openInvitation} /> : <>
      <MusicToggle className="invitation-music" playing={musicPlaying} labels={copy.music} onToggle={toggleMusic} />
      <LanguageSwitch className="invitation-language" language={language} onChange={setLanguage} />
      <main className="invitation-enter" lang={language}>
        <section className="sinhala-invitation" id="invitation" lang={language} aria-label="Ekmini and Isuru wedding invitation">
          <div className="sinhala-card">
            <img src={weddingAssetUrl({ url: coupleCard })} className="sinhala-card-art" alt="Illustrated portrait of Ekmini and Isuru in Kandyan bridal and nilame attire, surrounded by white jasmine and a gold frame" width={851} height={1849} fetchPriority="high" />
            <div className="sinhala-card-toolbar">
              <a href="#invitation" className="monogram" aria-label="Ekmini and Isuru">E <span>&</span> I</a>
              <Button variant="outline" size="sm" onClick={() => { setCopied(false); setShareOpen(true); }}><Share2 /> {copy.card.share}</Button>
            </div>
            <div className="sinhala-card-copy language-fade" key={language}>
              <p className="sinhala-welcome">{copy.card.welcome}</p>
              <h1 className="sinhala-wedding-title">{copy.card.title[0]}<br />{copy.card.title[1]}</h1>
              <p className="sinhala-family-intro">{copy.card.familyIntro}</p>
              <div className="sinhala-families">
                <div className="sinhala-family">
                  <p className="sinhala-parents"><span>{copy.card.brideParents[0]}</span><small>{copy.card.brideParents[1]}</small><span>{copy.card.brideParents[2]}</span>{copy.card.brideParents[3] && <small>{copy.card.brideParents[3]}</small>}</p>
                  <p className="sinhala-relation">{copy.card.brideRelation}</p>
                  <strong className="sinhala-name">{copy.card.bride}</strong>
                </div>
                <span className="sinhala-ampersand" aria-hidden="true">&</span>
                <div className="sinhala-family">
                  <p className="sinhala-parents"><span>{copy.card.groomParents[0]}</span><small>{copy.card.groomParents[1]}</small><span>{copy.card.groomParents[2]}</span>{copy.card.groomParents[3] && <small>{copy.card.groomParents[3]}</small>}</p>
                  <p className="sinhala-relation">{copy.card.groomRelation}</p>
                  <strong className="sinhala-name">{copy.card.groom}</strong>
                </div>
              </div>
              <div className="sinhala-ornament" aria-hidden="true"><Heart size={18} strokeWidth={1} /></div>
            </div>
          </div>
          <div className="sinhala-date-card language-fade" key={`details-${language}`}>
            <Heart className="sinhala-date-heart" size={26} strokeWidth={1} />
            {guestLine && <p className="sinhala-guest">{guestLine[0]}<strong>{guestLine[1]}</strong>{guestLine[2]}</p>}
            <p className="sinhala-invite-copy">{copy.details.invite[0]}<br />{copy.details.invite[1]}</p>
            <p className="sinhala-date">{copy.details.date}</p>
            <div className="sinhala-poruwa">
              {copy.details.schedule.map(item => <div className="sinhala-schedule-item" key={item.title}><h2>{item.title}</h2><p>{item.time}</p></div>)}
            </div>
            <Button variant="outline" asChild size="sm" className="mb-4"><a href="#venue"><MapPin /> {copy.details.venue}</a></Button><br />
            <Button variant="outline" size="sm" onClick={() => setLetterOpen(true)}>{copy.details.letter} <ArrowUpRight size={16} /></Button>
            <a className="sinhala-more" href="#countdown">{copy.details.more} <ArrowDown size={15} /></a>
          </div>
        </section>
        <section className="section countdown-section botanical-section" id="countdown" lang={language}>
          <Flower2 className="botanical-flourish" size={26} strokeWidth={1} />
          <p className="eyebrow">{copy.countdown.eyebrow}</p>
          <h2 className="section-title">{copy.countdown.title}</h2>
          <div className="countdown" aria-label={copy.countdown.label}>{(["days", "hours", "minutes", "seconds"] as const).map(unit => <div className="countdown-unit" key={unit}><strong>{time ? String(time[unit]).padStart(2, "0") : "—"}</strong><span>{copy.countdown.units[unit]}</span></div>)}</div>
        </section>
        <WeddingVenueMap language={language} />
        <section className="section note-section botanical-section wedding-thanks" id="our-note" lang={language} aria-label={copy.thanks.label}>
          <p className="thanks-eyebrow">{copy.thanks.eyebrow}</p>
          <h2 className="thanks-title">{copy.thanks.title}</h2>
          <div className="thanks-ornament" aria-hidden="true"><span>◆</span></div>
          <p className="thanks-copy">{copy.thanks.copy[0]}<br className="thanks-line-break" /> {copy.thanks.copy[1]}<br className="thanks-line-break" /> {copy.thanks.copy[2]}</p>
          <div className="thanks-keepsake">
            <p className="thanks-names"><span>{copy.thanks.bride}</span><Heart size={25} fill="currentColor" strokeWidth={1} aria-hidden="true" /><span>{copy.thanks.groom}</span></p>
            <div className="thanks-rule" aria-hidden="true" />
            <p className="thanks-date">{copy.thanks.date}</p>
          </div>
          <figure className="thanks-portrait">
            <img src={weddingAssetUrl({ url: couplePortrait })} alt="Illustrated portrait of Ekmini in a white gown holding a white bouquet beside Isuru in a navy suit under a garden arch" width={1199} height={1312} loading="lazy" />
          </figure>
        </section>
      </main>
      <footer className="site-footer" lang={language}><a className="monogram" href="#invitation">E <span>&</span> I</a><span>{copy.footer}</span><Heart size={15} strokeWidth={1} /></footer>
      <p className="studio-credit" lang={language}>{copy.credit.before} <a href={invitationStudio.url} target="_blank" rel="noopener noreferrer">{invitationStudio.name}</a><a className="studio-credit-contact" href={invitationStudio.url} target="_blank" rel="noopener noreferrer">{copy.credit.contact} <ArrowUpRight size={12} aria-hidden="true" /></a></p>
      <Dialog open={letterOpen} onOpenChange={setLetterOpen}><DialogContent className="max-w-md botanical-letter" lang={language}><div className="letter"><Flower2 className="letter-icon" size={40} strokeWidth={1} /><p className="eyebrow">{copy.letter.eyebrow}</p><DialogTitle className="section-title">{copy.letter.title}</DialogTitle><DialogDescription className="section-copy">{copy.letter.copy}</DialogDescription><div className="botanical-divider"><Heart size={18} strokeWidth={1} /></div><p className="hero-date">{copy.letter.date}</p><Button variant="ghost" asChild><a href="#venue" onClick={() => setLetterOpen(false)}><MapPin /> {copy.letter.venue} <ArrowDown /></a></Button><p className="note-signature">{copy.letter.signature}</p><Button variant="outline" className="mt-5" onClick={downloadCalendar}><CalendarDays /> {copy.letter.calendar}</Button></div></DialogContent></Dialog>
      <Dialog open={shareOpen} onOpenChange={setShareOpen}><DialogContent className="max-w-sm botanical-letter" lang={language}><DialogTitle className="share-title">{copy.share.title}</DialogTitle><DialogDescription>{copy.share.copy}</DialogDescription><Button onClick={copyInvitation}>{copied ? <Check /> : <Copy />}{copied ? copy.share.copied : copy.share.copyLink}</Button><Button asChild variant="outline"><a href={`https://wa.me/?text=${encodeURIComponent(copy.share.message)}`} onClick={event => { event.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(copy.share.message + invitationUrl())}`; }} target="_blank" rel="noreferrer"><Share2 /> {copy.share.whatsapp}</a></Button></DialogContent></Dialog>
      </>}
    </>
  );
}
