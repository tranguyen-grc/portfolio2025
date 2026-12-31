// Reads an SVG path as absolute cubic curves, so its points can be moved around.
// Covers the commands Illustrator exports: M, L, H, V, C, S and Z.
export function parsePath(d) {
  const tokens = d.match(/[a-z]|-?\d*\.?\d+(?:e-?\d+)?/gi);
  const segments = [];
  let index = 0;
  let command;
  let x = 0;
  let y = 0;
  let startX = 0;
  let startY = 0;
  // Second handle of the last curve, which S mirrors
  let handleX = 0;
  let handleY = 0;
  const next = () => Number(tokens[index++]);

  while (index < tokens.length) {
    if (/[a-z]/i.test(tokens[index])) command = tokens[index++];
    const type = command.toUpperCase();
    const isRelative = command !== type;
    const fromX = isRelative ? x : 0;
    const fromY = isRelative ? y : 0;

    if (type === 'Z') {
      segments.push({ type, points: [] });
      x = handleX = startX;
      y = handleY = startY;
      continue;
    }
    if (type === 'M') {
      x = startX = handleX = fromX + next();
      y = startY = handleY = fromY + next();
      segments.push({ type, points: [[x, y]] });
      command = isRelative ? 'l' : 'L';
      continue;
    }

    let points;
    if (type === 'C' || type === 'S') {
      const first =
        type === 'C' ? [fromX + next(), fromY + next()] : [2 * x - handleX, 2 * y - handleY];
      points = [first, [fromX + next(), fromY + next()], [fromX + next(), fromY + next()]];
    } else {
      const endX = type === 'V' ? x : fromX + next();
      const endY = type === 'H' ? y : fromY + next();
      points = [
        [x + (endX - x) / 3, y + (endY - y) / 3],
        [x + ((endX - x) * 2) / 3, y + ((endY - y) * 2) / 3],
        [endX, endY],
      ];
    }
    segments.push({ type: 'C', points });
    [handleX, handleY] = points[1];
    [x, y] = points[2];
  }
  return segments;
}

// Path data with every point moved by `move(x, y)`
export function bendPath(segments, move) {
  return segments
    .map(({ type, points }) => {
      const moved = points.flatMap(([x, y]) => move(x, y).map((value) => value.toFixed(2)));
      return type + moved.join(' ');
    })
    .join('');
}
