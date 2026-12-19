import { describe, expect, it } from "vitest";
import { calendarFile, countdown, decodeGuestName, encodeGuestName, guestFromSearch, guestInvitationLink, guestName, wedding, venueDirectionsUrl, venueMapEmbedUrl } from "./wedding";

describe("Wedding invitation", () => {
  it("personalizes the invitation for Ekmini and Isuru", () => {
    expect(wedding.bride).toBe("Ekmini");
    expect(wedding.groom).toBe("Isuru");
    expect(calendarFile()).toContain("SUMMARY:Ekmini & Isuru's Wedding");
  });
  it("never counts below zero after the wedding", () => {
    expect(countdown("2027-06-18T16:00:00+05:30", Date.parse("2027-06-19T00:00:00Z"))).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
  it("sets the wedding date to 3 February 2027", () => {
    expect(wedding.date).toBe("2027-02-03T00:00:00+05:30");
    expect(calendarFile()).toContain("DTSTART;VALUE=DATE:20270203");
    expect(calendarFile()).toContain("DTEND;VALUE=DATE:20270204");
  });
  it("sets Asliya Regency as the venue in the calendar", () => {
    expect(wedding.venue).toBe("Asliya Regency, Pilassa, Kurunegala");
    expect(calendarFile()).toContain("LOCATION:Asliya Regency\\, Pilassa\\, Kurunegala");
  });
  it("opens directions to the confirmed Asliya Hotels listing", () => {
    const url = new URL(venueDirectionsUrl());
    expect(url.searchParams.get("destination_place_id")).toBe("ChIJFUkMUuU44zoRKysrAuMnCNY");
    expect(url.searchParams.get("destination")).toBe("Asliya Regency, Pilassa, Kurunegala");
  });
  it("embeds the venue map without an API key", () => {
    const url = new URL(venueMapEmbedUrl("si"));
    expect(url.searchParams.get("output")).toBe("embed");
    expect(url.searchParams.get("q")).toBe("Asliya Regency, Pilassa, Kurunegala");
    expect(url.searchParams.get("hl")).toBe("si");
  });
});

describe("Guest invitation links", () => {
  it("cleans the guest name from a link", () => {
    expect(guestName("  සුනිල්   මහතා  ")).toBe("සුනිල් මහතා");
    expect(guestName("   ")).toBeUndefined();
    expect(guestName(undefined)).toBeUndefined();
    expect(guestName(42)).toBeUndefined();
    expect(guestName("a".repeat(200))).toHaveLength(80);
  });
  it("builds a short personal link at the invitation's address", () => {
    const link = new URL(guestInvitationLink("https://kandian.vercel.app/link?x=1", "ලහිරු අයියා සහ මධු අක්කා"));
    expect(link.pathname).toBe("/");
    expect(link.searchParams.has("x")).toBe(false);
    expect(decodeGuestName(link.searchParams.get("g"))).toBe("ලහිරු අයියා සහ මධු අක්කා");
    expect(link.toString().length).toBeLessThan(60);
  });
  it("round-trips Sinhala, English and mixed names through short codes", () => {
    for (const name of ["ශ්‍රී ලාල් මහතා", "Mr. & Mrs. Perera", "W. D. ගාමිණි මුණසිංහ මහතා සහ පවුල", "Anushka 😊 family", "ඉසුරු"]) {
      const code = encodeGuestName(name)!;
      expect(code).toMatch(/^[su][A-Za-z0-9_-]+$/);
      expect(decodeGuestName(code)).toBe(name);
    }
  });
  it("ignores broken codes and still reads older links", () => {
    expect(decodeGuestName("x123")).toBeUndefined();
    expect(decodeGuestName("s!!")).toBeUndefined();
    expect(decodeGuestName(undefined)).toBeUndefined();
    expect(guestFromSearch({ to: "සුනිල් මහතා" })).toBe("සුනිල් මහතා");
    expect(guestFromSearch({ g: encodeGuestName("ඉසුරු"), to: "other" })).toBe("ඉසුරු");
  });
});
