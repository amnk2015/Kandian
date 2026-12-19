/** The invitation's public address, used for link previews (WhatsApp, Facebook). Set VITE_SITE_URL when the domain changes. */
export const siteUrl = (import.meta.env["VITE_SITE_URL"] || "https://kandian.vercel.app").replace(/\/+$/, "");

/** The studio that made this invitation, credited at the foot of the page. */
export const invitationStudio = { name: "The Velvet Cards", url: "https://www.facebook.com/thevelvetcards/" };

export const wedding = {
  bride: "Ekmini",
  groom: "Isuru",
  date: "2027-02-03T00:00:00+05:30",
  dateLabel: "Wednesday, 3 February 2027",
  /** The day's timings, shown in order on the invitation. Add or remove entries for each wedding. */
  schedule: [
    { titleSinhala: "වේලාව", title: "Time", timeSinhala: "පෙ.ව. 09.00 – ප.ව. 04.00", time: "9.00 a.m. – 4.00 p.m." },
    { titleSinhala: "පෝරුවේ චාරිත්‍ර", title: "Poruwa Ceremony", timeSinhala: "පෙ.ව. 09.30 – පෙ.ව. 10.30", time: "9.30 a.m. – 10.30 a.m." },
  ],
  venue: "Asliya Regency, Pilassa, Kurunegala",
  venueSinhala: "අස්ලිය රීජන්සි, පිලැස්ස, කුරුණෑගල",
  venuePlaceId: "ChIJFUkMUuU44zoRKysrAuMnCNY",
};

export function venueDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(wedding.venue)}&destination_place_id=${wedding.venuePlaceId}`;
}

function escapeCalendarText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export function calendarFile() {
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Our Wedding//Invitation//EN", "BEGIN:VEVENT", "UID:ekmi-isuru-wedding-2027", "DTSTAMP:20261210T000000Z", "DTSTART;VALUE=DATE:20270203", "DTEND;VALUE=DATE:20270204", `SUMMARY:${wedding.bride} & ${wedding.groom}'s Wedding`, `LOCATION:${escapeCalendarText(wedding.venue)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}

export function countdown(date: string, now: number) {
  const remaining = Math.max(0, new Date(date).getTime() - now);
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor(remaining / 3600000) % 24,
    minutes: Math.floor(remaining / 60000) % 60,
    seconds: Math.floor(remaining / 1000) % 60,
  };
}
const guestNameMaxLength = 80;

/** Cleans the guest name carried in an invitation link (`?to=`), or returns undefined when there is none. */
export function guestName(value: unknown) {
  if (typeof value !== "string") return undefined;
  const name = value.replace(/\s+/g, " ").trim().slice(0, guestNameMaxLength);
  return name || undefined;
}

/** Builds a personal invitation link for one guest from the invitation's own address. */
export function guestInvitationLink(invitationUrl: string, name: string) {
  const url = new URL("/", invitationUrl);
  const guest = guestName(name);
  if (guest) url.searchParams.set("to", guest);
  return url.toString();
}
