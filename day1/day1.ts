import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const input = readFileSync(join(import.meta.dirname, 'data.txt'), 'utf8').trim();

function solve(text: string) {
  const ids = text.trim().split('\n').map(Number);
  const timesSeen = new Map<number, number>();

  for (const id of ids) {
    timesSeen.set(id, (timesSeen.get(id) ?? 0) + 1);
  }

  const counted = [...timesSeen.entries()].map(([id, count]) => ({ id, count }));

  return (
    counted
      // .sort((a, b) => b.count - a.count)
      .sort((a, b) => a.count - b.count)
      .slice(0, 3)
      .reduce((product, item) => product * item.id, 1)
  );
}

console.log(solve(input));

