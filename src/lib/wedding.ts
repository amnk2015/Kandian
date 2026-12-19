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
    { titleSinhala: "වේලාව", title: "Time", timeSinhala: "පෙ.ව. 08.00 – ප.ව. 04.00", time: "8.00 a.m. – 4.00 p.m." },
    { titleSinhala: "පෝරුවේ චාරිත්‍ර", title: "Poruwa Ceremony", timeSinhala: "පෙ.ව. 09.30 – පෙ.ව. 10.30", time: "9.30 a.m. – 10.30 a.m." },
  ],
  venue: "Asliya Regency, Pilassa, Kurunegala",
  venueSinhala: "අස්ලිය රීජන්සි, පිලැස්ස, කුරුණෑගල",
  venuePlaceId: "ChIJFUkMUuU44zoRKysrAuMnCNY",
};

export function venueDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(wedding.venue)}&destination_place_id=${wedding.venuePlaceId}`;
}

/** A Google Maps embed that needs no API key, so the venue map shows on every host. */
export function venueMapEmbedUrl(language: string) {
  const params = new URLSearchParams({ q: wedding.venue, hl: language, z: "16", output: "embed" });
  return `https://www.google.com/maps?${params}`;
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

// Short guest codes. Sinhala letters all sit in one 128-character Unicode block (U+0D80–U+0DFF), so
// each fits in 7 bits instead of the 9 URL characters it takes percent-encoded. A few slots that
// Unicode leaves empty in that block carry the space, the joiner in "ශ්‍රී" and an escape for one
// ASCII character. Names that pack better as plain UTF-8 (English names) use that instead.
const codeAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const sinhalaBase = 0x0d80;
const packedSpace = 0x00; // U+0D80 is unassigned
const packedJoiner = 0x04; // U+0D84 is unassigned
const packedAscii = 0x7f; // U+0DFF is unassigned; the next 7 bits are an ASCII character
const unassignedSinhala = new Set([0x00, 0x04, 0x7f]);

function bitsToCode(bits: number[]) {
  let code = "";
  for (let i = 0; i < bits.length; i += 6) {
    let value = 0;
    for (let j = 0; j < 6; j++) value = (value << 1) | (bits[i + j] ?? 0);
    code += codeAlphabet[value];
  }
  return code;
}

function codeToBits(code: string) {
  const bits: number[] = [];
  for (const char of code) {
    const value = codeAlphabet.indexOf(char);
    if (value < 0) return undefined;
    for (let j = 5; j >= 0; j--) bits.push((value >> j) & 1);
  }
  return bits;
}

function pushBits(bits: number[], value: number, width: number) {
  for (let j = width - 1; j >= 0; j--) bits.push((value >> j) & 1);
}

function packSinhala(name: string) {
  const bits: number[] = [];
  for (const char of name) {
    const point = char.codePointAt(0) ?? 0;
    if (char === " ") pushBits(bits, packedSpace, 7);
    else if (point === 0x200d) pushBits(bits, packedJoiner, 7);
    else if (point >= sinhalaBase && point <= 0x0dff && !unassignedSinhala.has(point - sinhalaBase)) pushBits(bits, point - sinhalaBase, 7);
    else if (point < 0x80) { pushBits(bits, packedAscii, 7); pushBits(bits, point, 7); }
    else return undefined;
  }
  return `s${bitsToCode(bits)}`;
}

function packUtf8(name: string) {
  const bits: number[] = [];
  for (const byte of new TextEncoder().encode(name)) pushBits(bits, byte, 8);
  return `u${bitsToCode(bits)}`;
}

/** Turns a guest's name into a short code for their invitation link (`?g=`). */
export function encodeGuestName(name: string) {
  const guest = guestName(name);
  if (!guest) return undefined;
  const sinhala = packSinhala(guest);
  const utf8 = packUtf8(guest);
  return sinhala && sinhala.length <= utf8.length ? sinhala : utf8;
}

/** Reads the guest's name back from a short code, or returns undefined if the code is broken. */
export function decodeGuestName(value: unknown) {
  if (typeof value !== "string" || value.length < 2 || value.length > 400) return undefined;
  const bits = codeToBits(value.slice(1));
  if (!bits) return undefined;
  const read = (at: number, width: number) => bits.slice(at, at + width).reduce((total, bit) => (total << 1) | bit, 0);
  if (value[0] === "s") {
    let name = "";
    for (let at = 0; at + 7 <= bits.length; at += 7) {
      const symbol = read(at, 7);
      if (symbol === packedSpace) name += " ";
      else if (symbol === packedJoiner) name += "\u200d";
      else if (symbol === packedAscii) {
        if (at + 14 > bits.length) break;
        at += 7;
        name += String.fromCharCode(read(at, 7));
      } else name += String.fromCodePoint(sinhalaBase + symbol);
    }
    return guestName(name);
  }
  if (value[0] === "u") {
    const bytes = new Uint8Array(Math.floor(bits.length / 8));
    for (let i = 0; i < bytes.length; i++) bytes[i] = read(i * 8, 8);
    try { return guestName(new TextDecoder("utf-8", { fatal: true }).decode(bytes)); }
    catch { return undefined; }
  }
  return undefined;
}

/** Reads the guest's name from an invitation link: the short `?g=` code, or the older `?to=` name. */
export function guestFromSearch(search: { g?: unknown; to?: unknown }) {
  return decodeGuestName(search.g) ?? guestName(search.to);
}

/** Builds a short personal invitation link for one guest from the invitation's own address. */
export function guestInvitationLink(invitationUrl: string, name: string) {
  const url = new URL("/", invitationUrl);
  const code = encodeGuestName(name);
  if (code) url.searchParams.set("g", code);
  return url.toString();
}
