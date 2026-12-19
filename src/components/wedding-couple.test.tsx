import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WeddingCouple } from "./wedding-couple";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Couple entrance playback", () => {
  it("starts the muted entrance and replays from the beginning after it ends", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    render(<WeddingCouple src="/couple.mp4" poster="/couple.jpg" />);
    expect(play).toHaveBeenCalledTimes(1);
    const video = screen.getByLabelText("Ekmini and Isuru walking together in traditional Kandyan wedding attire") as HTMLVideoElement;
    video.currentTime = 8;
    fireEvent.ended(video);
    fireEvent.click(screen.getByRole("button", { name: "Replay animation" }));
    expect(video.currentTime).toBe(0);
    expect(play).toHaveBeenCalledTimes(2);
  });

  it("does not start automatically when reduced motion is requested", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(query => ({ matches: true, media: query, onchange: null, addListener: vi.fn(), removeListener: vi.fn(), addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn() }));
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    render(<WeddingCouple src="/couple.mp4" poster="/couple.jpg" />);
    expect(play).not.toHaveBeenCalled();
    expect(pause).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Play animation" }));
    expect(play).toHaveBeenCalledTimes(1);
  });
});