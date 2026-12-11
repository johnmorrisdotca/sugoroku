import { afterEach, describe, expect, it, vi } from "vitest";

import { createSounds, packagedSounds } from "./play-entry.ts";

afterEach(() => vi.unstubAllGlobals());

describe("optional board sounds", () => {
  it("resolves each packaged sound beside the library", () => {
    const sounds = packagedSounds();
    expect(Object.keys(sounds).sort()).toEqual(["clack", "cube", "dice", "hit"]);
    for (const [name, url] of Object.entries(sounds)) {
      expect(new URL(url).pathname).toMatch(new RegExp(`/sounds/${name}\\.wav$`));
    }
  });

  it("creates clips on demand, restarts a reused clip and stops them when destroyed", () => {
    const clips: AudioStub[] = [];
    class AudioStub {
      currentTime = 0;
      play = vi.fn().mockResolvedValue(undefined);
      pause = vi.fn();

      constructor(readonly url: string) {
        clips.push(this);
      }
    }

    vi.stubGlobal("Audio", AudioStub);
    const player = createSounds({ dice: "/dice.wav", hit: "/hit.wav" });
    player.play("cube");
    expect(clips).toHaveLength(0);
    player.play("dice");
    const [dice] = clips;
    expect(dice?.url).toBe("/dice.wav");
    if (!dice) throw new Error("Dice sound was not created");
    dice.currentTime = 0.5;
    dice.play.mockRejectedValueOnce(new Error("Playback blocked"));
    player.play("dice");
    expect(dice.currentTime).toBe(0);
    expect(dice.play).toHaveBeenCalledTimes(2);
    player.play("hit");
    expect(clips.map((clip) => clip.url)).toEqual(["/dice.wav", "/hit.wav"]);

    player.destroy();
    for (const clip of clips) expect(clip.pause).toHaveBeenCalledOnce();
    player.play("dice");
    expect(clips).toHaveLength(2);
    expect(dice.play).toHaveBeenCalledTimes(2);
  });

  it("can be used where there is no browser audio", () => {
    vi.stubGlobal("Audio", undefined);
    const player = createSounds({ dice: "/dice.wav" });
    expect(() => player.play("dice")).not.toThrow();
    expect(() => player.destroy()).not.toThrow();
  });
});
