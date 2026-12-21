/**
 * Thai-safe text splitting for per-word / per-letter animation (lead-owned; every text-fx uses this).
 *
 * Why: Thai has no spaces between words and stacks vowels / tone marks on consonants.
 *  - Splitting by code point (`[...str]`, `str.split("")`) detaches marks like ั ้ ี from their base → broken glyphs.
 *  - Wrapping every letter in a span kills the browser's Thai line breaking → lines break mid-word.
 * So: split into WORDS with Intl.Segmenter (word granularity knows Thai), render each word as an
 * inline-block `white-space: nowrap` span, and only inside a word split into GRAPHEME clusters.
 * Whitespace segments stay as real text nodes (" ") so Latin lines still wrap between words.
 *
 * Accessibility: put the full string on the parent (`aria-label` or an sr-only copy) and mark the pieces aria-hidden.
 */

export type Segment = {
  /** the exact text of this segment */
  text: string;
  /** true for whitespace — render as plain text, never animate */
  space: boolean;
  /** grapheme clusters (user-perceived letters) of `text`; Thai marks stay attached */
  chars: string[];
};

const wordSegmenter = (locale: string) => new Intl.Segmenter(locale, { granularity: "word" });
const graphemeSegmenter = (locale: string) => new Intl.Segmenter(locale, { granularity: "grapheme" });

/** Grapheme clusters of a string (never splits a Thai consonant from its vowel/tone marks). */
export function graphemes(text: string, locale = "th"): string[] {
  return Array.from(graphemeSegmenter(locale).segment(text), (s) => s.segment);
}

/**
 * Split text into words (+ whitespace runs). Punctuation sticks to the preceding word so it never
 * starts a line on its own. Locale "th" segments Thai and Latin correctly, so it is the default.
 */
export function splitWords(text: string, locale = "th"): Segment[] {
  const out: Segment[] = [];
  for (const { segment, isWordLike } of wordSegmenter(locale).segment(text)) {
    if (/^\s+$/.test(segment)) {
      out.push({ text: segment, space: true, chars: [] });
      continue;
    }
    const prev = out[out.length - 1];
    if (!isWordLike && prev && !prev.space) {
      prev.text += segment;
      prev.chars = graphemes(prev.text, locale);
      continue;
    }
    out.push({ text: segment, space: false, chars: graphemes(segment, locale) });
  }
  return out;
}

/** Number of non-space words — handy for staggering / scroll thresholds. */
export function countWords(segments: Segment[]): number {
  return segments.reduce((n, s) => n + (s.space ? 0 : 1), 0);
}
