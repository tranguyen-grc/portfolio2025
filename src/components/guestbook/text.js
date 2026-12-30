// Shared by the site and the server (api/guestbook.js), so both agree on what a note may contain.
export const MAX_NOTE = 60;
export const MAX_NAME = 24;
// Emoji and some alphabets take several bytes per letter
const MAX_BYTES = 240;
const MAX_LETTER_BYTES = 16;

const encoder = new TextEncoder();
const segmenter = Intl.Segmenter && new Intl.Segmenter(undefined, { granularity: 'grapheme' });

export function clean(value) {
  if (typeof value !== 'string') return '';
  return (
    value
      .normalize('NFC')
      .replace(/\s+/g, ' ')
      // Invisible and text-reversing characters
      .replace(/\p{C}/gu, '')
      // Piles of accents that spill over the lines around them
      .replace(/(\p{M}{2})\p{M}+/gu, '$1')
      .trim()
  );
}

// Letters as people see them, so an accented letter or an emoji counts as one
function splitLetters(text) {
  if (!segmenter) return Array.from(text);
  return Array.from(segmenter.segment(text), ({ segment }) => segment).flatMap((letter) =>
    encoder.encode(letter).length > MAX_LETTER_BYTES ? Array.from(letter) : [letter],
  );
}

export const countLetters = (text) => splitLetters(text).length;

export const fits = (text, max) =>
  countLetters(text) <= max && encoder.encode(text).length <= MAX_BYTES;

// [{ letter: 'H', bytes: ['01001000'] }, ...]
export const toBinary = (text) =>
  splitLetters(text).map((letter) => ({
    letter,
    bytes: Array.from(encoder.encode(letter), (byte) => byte.toString(2).padStart(8, '0')),
  }));
