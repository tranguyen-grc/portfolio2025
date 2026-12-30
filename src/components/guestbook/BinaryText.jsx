import { memo } from 'react';
import { toBinary } from './text';

// Eight digits stacked two wide and four tall
const stack = (byte) => byte.match(/../g).join('\n');

// Splits after each space, so lines only break between words
function toWords(letters) {
  const words = [[]];
  letters.forEach((item, i) => {
    words.at(-1).push({ ...item, key: `${i}-${item.letter}` });
    if (item.letter === ' ') words.push([]);
  });
  return words;
}

// Writes a note as blocks of binary with each letter centered on its own block. The two are laid
// out the same whichever one shows. `show` is 'digits', 'letters', or 'flip' to turn each new
// letter into digits.
function BinaryText({ text, show }) {
  return (
    <span aria-hidden="true" data-show={show} className="binary-text">
      {toWords(toBinary(text)).map((word, i) => (
        <span key={i} className="flex max-w-full flex-wrap gap-y-1.5">
          {word.map(({ letter, bytes, key }) => (
            <span key={key} className="relative flex">
              {bytes.map((byte, j) => (
                <span key={j} className="binary-digits">
                  {stack(byte)}
                </span>
              ))}
              <span className="binary-letter">{letter}</span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export default memo(BinaryText);
