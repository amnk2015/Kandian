import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Check, Copy, Eye, Heart, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { guestInvitationLink, guestName } from "@/lib/wedding";

export const Route = createFileRoute("/link")({
  head: () => ({ meta: [
    { title: "ආරාධනා link හදන්න — Ekmini & Isuru" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: GuestLinkMaker,
});

function GuestLinkMaker() {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);

  function makeLink(event: FormEvent) {
    event.preventDefault();
    const guest = guestName(name);
    if (!guest) return;
    setLink(guestInvitationLink(window.location.href, guest));
    setCopied(false);
  }
  async function copyLink() {
    try { await navigator.clipboard.writeText(link); setCopied(true); }
    catch { setCopied(false); }
  }
  const whatsappText = `ඔබට අපේ විවාහ මංගල උත්සවයට ආදරයෙන් ආරාධනා කරමු 💐\n${link}`;

  return (
    <main className="link-maker" lang="si">
      <div className="link-maker-card">
        <Heart className="link-maker-heart" size={26} strokeWidth={1} aria-hidden="true" />
        <h1 className="link-maker-title">ආරාධනා link හදන්න</h1>
        <p className="link-maker-help">අමුත්තාගේ නම ලියලා link එක හදන්න. ඒ link එක open කළාම ආරාධනා පත්‍රයේ ඒ නම පෙන්වයි.</p>
        <form className="link-maker-form" onSubmit={makeLink}>
          <Label htmlFor="guest-name">අමුත්තාගේ නම</Label>
          <Input id="guest-name" value={name} maxLength={80} autoComplete="off" placeholder="උදා: සුනිල් මහතා සහ පවුල" onChange={event => { setName(event.target.value); setLink(""); setCopied(false); }} />
          <Button type="submit" disabled={!guestName(name)}>Link එක හදන්න</Button>
        </form>
        {link && (
          <div className="link-maker-result">
            <p className="link-maker-url">{link}</p>
            <div className="link-maker-actions">
              <Button variant="outline" onClick={copyLink}>{copied ? <Check /> : <Copy />}{copied ? "Copy කළා" : "Copy කරන්න"}</Button>
              <Button variant="outline" asChild><a href={`https://wa.me/?text=${encodeURIComponent(whatsappText)}`} target="_blank" rel="noreferrer"><Share2 /> WhatsApp</a></Button>
              <Button variant="ghost" asChild><a href={link} target="_blank" rel="noreferrer"><Eye /> බලන්න</a></Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
