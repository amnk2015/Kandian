import { describe, expect, it } from "vitest";
import { calendarFile, countdown, guestInvitationLink, guestName, wedding, venueDirectionsUrl } from "./wedding";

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
});

describe("Guest invitation links", () => {
  it("cleans the guest name from a link", () => {
    expect(guestName("  සුනිල්   මහතා  ")).toBe("සුනිල් මහතා");
    expect(guestName("   ")).toBeUndefined();
    expect(guestName(undefined)).toBeUndefined();
    expect(guestName(42)).toBeUndefined();
    expect(guestName("a".repeat(200))).toHaveLength(80);
  });
  it("builds a personal link at the invitation's address", () => {
    const link = new URL(guestInvitationLink("https://isuruekmi.lovable.app/link?x=1", "සුනිල් මහතා සහ පවුල"));
    expect(link.pathname).toBe("/");
    expect(link.searchParams.get("to")).toBe("සුනිල් මහතා සහ පවුල");
    expect(link.searchParams.has("x")).toBe(false);
  });
});
