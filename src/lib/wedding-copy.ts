import { invitationStudio, wedding } from "./wedding";

export type Language = "si" | "en";

/** Every guest-facing line of the invitation, in Sinhala and English, so the language switch changes all of it. */
export const weddingCopy = {
  si: {
    languageLabel: "ආරාධනයේ භාෂාව",
    music: { play: "සංගීතය වාදනය කරන්න", pause: "සංගීතය නවත්වන්න", unavailable: "සංගීතය දැන් ලබාගත නොහැක.", blocked: "සංගීතය ආරම්භ වුණේ නැහැ. නැවත ඔබන්න." },
    opening: { shri: "ශ්‍රී", title: "සුභ මංගලම්", bride: "එක්මිණී", and: "සහ", groom: "ඉසුරු", open: "ආරාධනය බලන්න" },
    card: {
      share: "ආරාධනය බෙදාගන්න", welcome: "සාදර ඇරයුමයි", title: ["විවාහ මංගල", "උත්සවය"], familyIntro: "දෙමාපියන්ගේ ආශිර්වාදය සමඟින්",
      brideParents: ["W. D. ගාමිණි මුණසිංහ", "මහතා සහ", "L. S. සදකාන්තී", "මහත්මියගේ"], brideRelation: "ආදරණීය දියණිය", bride: "එක්මිණී",
      groomParents: ["A. M. ජයසිංහ", "මහතා සහ", "R. A. U. රණතුංග", "මහත්මියගේ"], groomRelation: "ආදරණීය පුතු", groom: "ඉසුරු",
    },
    guest: (name: string) => ["ආදරණීය ", name, " වෙත"] as const,
    details: {
      invite: ["අපේ ආදර කතාවේ නව ඇරඹුම", "සමරන්න ඔබට ආදරයෙන් ආරාධනා කරමු."], date: "2027 පෙබරවාරි 03 · බදාදා",
      schedule: wedding.schedule.map(item => ({ title: item.titleSinhala, time: `වේලාව: ${item.timeSinhala}` })), venue: "ස්ථානය බලන්න", letter: "ආරාධනා පත බලන්න", more: "අපේ විශේෂ දවස",
    },
    countdown: { eyebrow: "සෑම මොහොතකම අපේ විශේෂ දවස ළං වෙනවා", title: "අපේ මංගල දිනයට තව", label: "මංගල දිනයට ඉතිරි කාලය", units: { days: "දින", hours: "පැය", minutes: "මිනිත්තු", seconds: "තත්පර" }, date: "2027 පෙබරවාරි 03 · බදාදා", arrived: "අද අපේ මංගල දිනයයි!", note: "ඔබගේ පැමිණීම අපට වටිනාම තෑග්ගයි", next: "ස්ථානය බලන්න" },
    venue: {
      eyebrow: "අපේ විශේෂ දවසේ හමුවෙමු", title: "උත්සවය පැවැත්වෙන ස්ථානය", address: wedding.venueSinhala,
      prompt: "Google Maps හි ස්ථානය බලන්න.", showMap: "Google Map බලන්න", directions: "මාර්ගය බලන්න",
      noKey: "සිතියම දැන් ලබාගත නොහැක. පහත බොත්තමෙන් මාර්ගය බලන්න.", preview: "සිතියම preview එකෙන් බලන්න. පහත බොත්තමෙන් Google Maps විවෘත කරන්න.",
    },
    thanks: { label: "අපේ ස්තුතිය", eyebrow: "ඔබ සැමට ආදරයෙන්", title: "ස්තුතියි", copy: ["සෙනෙහසින් ලියැවෙන අපගේ ජීවිත කතාවේ", "සුන්දරම දිනය, ඔබගේ පැමිණීමෙන්", "තවත් අර්ථවත් වනු ඇතැයි අපි විශ්වාස කරමු."], bride: "එක්මිණී", groom: "ඉසුරු", date: "2027 පෙබරවාරි 03" },
    footer: "අප ආදරය කරන ඔබ සැමට, ආදරයෙන්.",
    scrollHint: "පහළට යන්න",
    credit: { before: "මෙම ඩිජිටල් ආරාධනා පත නිර්මාණය කළේ", contact: "ඔබේ ආරාධනා පතත් අපෙන් සකසා ගන්න" },
    letter: { eyebrow: "විශේෂයෙන්ම ඔබට", title: "ඔබට ආරාධනා!", copy: "අපේ පවුල් සමඟින්, අපගේ මංගල පොරොන්දුවලට සාක්ෂි වී අපේ නව ජීවිතයේ ආරම්භය සමරන්න අපි ඔබට ආරාධනා කරමු.", date: "2027 පෙබරවාරි 03 · බදාදා", venue: "ස්ථානය සොයන්න", signature: "එක්මිණී සහ ඉසුරු", calendar: "දින දර්ශනයට එක් කරන්න" },
    share: { title: "ආදරය බෙදාගනිමු.", copy: "එක්මිණී සහ ඉසුරුගේ විවාහ ආරාධනය ඔබේ ආදරණීයයන් සමඟ බෙදාගන්න.", copyLink: "ආරාධනා link එක copy කරන්න", copied: "Link එක copy කළා", whatsapp: "WhatsApp හරහා බෙදාගන්න", message: "එක්මිණී සහ ඉසුරුගේ විවාහ මංගල උත්සවයට ඔබට ආදරයෙන් ආරාධනා කරමු! " },
  },
  en: {
    languageLabel: "Invitation language",
    music: { play: "Play music", pause: "Pause music", unavailable: "Music is unavailable. Please try again.", blocked: "Music couldn't start. Tap to try again." },
    opening: { shri: "", title: "Our Wedding", bride: wedding.bride, and: "&", groom: wedding.groom, open: "View invitation" },
    card: {
      share: "Share invitation", welcome: "You are warmly invited", title: ["Wedding", "Celebration"], familyIntro: "With the blessings of our parents",
      brideParents: ["Mr. W. D. Gamini Munasinghe", "and", "Mrs. L. S. Sadakanthi", ""], brideRelation: "Beloved daughter", bride: wedding.bride,
      groomParents: ["Mr. A. M. Jayasinghe", "and", "Mrs. R. A. U. Ranathunga", ""], groomRelation: "Beloved son", groom: wedding.groom,
    },
    guest: (name: string) => ["Dear ", name, ""] as const,
    details: {
      invite: ["We joyfully invite you to celebrate", "the beginning of our love story."], date: wedding.dateLabel,
      schedule: wedding.schedule.map(item => ({ title: item.title, time: `Time: ${item.time}` })), venue: "View venue", letter: "Open invitation letter", more: "Our special day",
    },
    countdown: { eyebrow: "Every moment brings our special day closer", title: "Counting down to our wedding", label: "Time left until the wedding", units: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" }, date: wedding.dateLabel, arrived: "Today is our wedding day!", note: "Your presence is the most precious gift to us", next: "See the venue" },
    venue: {
      eyebrow: "Meet us on our special day", title: "The Venue", address: wedding.venue,
      prompt: "See the venue on Google Maps.", showMap: "View Google Map", directions: "Get directions",
      noKey: "The map isn't available right now. Use the button below for directions.", preview: "View the map in the published invitation. Use the button below to open Google Maps.",
    },
    thanks: { label: "Our thanks", eyebrow: "With love to you all", title: "Thank you", copy: ["On the most beautiful day", "of our life's love story, your presence", "will make it all the more meaningful."], bride: wedding.bride, groom: wedding.groom, date: "3 February 2027" },
    footer: "Made with love, for the people we love.",
    scrollHint: "Scroll down",
    credit: { before: "Digital invitation crafted by", contact: "Order your own invitation" },
    letter: { eyebrow: "Especially for you", title: "You're invited.", copy: "Together with our families, we invite you to witness our vows and celebrate the start of our life together.", date: wedding.dateLabel, venue: "Find the venue", signature: `${wedding.bride} & ${wedding.groom}`, calendar: "Add to calendar" },
    share: { title: "A little love, shared.", copy: `Share ${wedding.bride} & ${wedding.groom}'s wedding invitation with someone special.`, copyLink: "Copy invitation link", copied: "Invitation link copied", whatsapp: "Share on WhatsApp", message: `You're invited to ${wedding.bride} & ${wedding.groom}'s wedding! ` },
  },
} as const;

export type WeddingCopy = (typeof weddingCopy)[Language];
