import { describe, expect, it } from "vitest";
import { countWords, graphemes, splitWords } from "../split-text";

describe("split-text", () => {
  it("keeps Thai vowel and tone marks on their consonant", () => {
    expect(graphemes("ที่นี่")).toEqual(["ที่", "นี่"]);
    expect(graphemes("รับฟัง")).toEqual(["รั", "บ", "ฟั", "ง"]);
  });

  it("splits Thai into words without spaces", () => {
    const words = splitWords("เอเจนซี่โฆษณาออนไลน์").filter((s) => !s.space).map((s) => s.text);
    expect(words.length).toBeGreaterThan(1);
    expect(words.join("")).toBe("เอเจนซี่โฆษณาออนไลน์");
  });

  it("keeps spaces as separate segments and punctuation on the word", () => {
    const segs = splitWords("Hello, brand world!");
    expect(segs.map((s) => s.text)).toEqual(["Hello,", " ", "brand", " ", "world!"]);
    expect(countWords(segs)).toBe(3);
  });

  it("round-trips mixed Thai + Latin text", () => {
    const text = "ทำโฆษณาผ่าน Google, Facebook และ TikTok";
    expect(splitWords(text).map((s) => s.text).join("")).toBe(text);
  });
});
