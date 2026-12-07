import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const Objects = {
  Tree: '#',
  Ground: '.',
} as const;

const lines = readFileSync(join(import.meta.dirname, 'data.txt'), 'utf8').trim();

let linesArray = lines.split('\n').map((line) => line.trim().split(''));

console.log(linesArray);
let counter = 0;

for (let i = 0; i < linesArray.length; i++) {
  for (let j = 0; j < linesArray[i].length; j++) {
    if (linesArray[i][j] === Objects.Tree) {
      // console.log(linesArray[i]);
      // console.log(linesArray[i].indexOf(Objects.Tree));
      for (let k = j + 1; k < linesArray[i].length; k++) {
        if (linesArray[i][k] === Objects.Tree) {
          let d = k - j;
          if (
            linesArray.length > i + d &&
            linesArray[i + d][j] === Objects.Tree && // lewy dolny
            linesArray[i][j + d] === Objects.Tree && // prawy gorny
            linesArray[i + d][j + d] === Objects.Tree // prawy dolny
          ) {
            counter++;
          }
        }
      }
    }
  }
}

console.log(counter);

// 00 04
// 40 44

//part2

// . . # . .
// . # . # .
// . . # . .

// 02 -> 13 -- [1 - 0 = 1][3 - 2 = 1] -- [1, 1]
// 13 -> 22 -- [2 - 1 = 1][2 - 3 = -1] -- [1, -1]
// 22 -> 11 -- [1 - 2 = -1][1 - 2 = -1] -- [-1, -1]
// 11 -> 02 -- [0 - 1 = -1][2 - 1 = 1] -- [-1, 1]

type Point = {
  row: number;
  col: number;
};

const trees: Array<Point> = [];
const treeKeys = new Set<string>();

for (let i = 0; i < linesArray.length; i++) {
  for (let j = 0; j < linesArray[i].length; j++) {
    if (linesArray[i][j] === Objects.Tree) {
      trees.push({ row: i, col: j });
      treeKeys.add(`${i},${j}`);
    }
  }
}

function isTree(point: Point): boolean {
  const { row, col } = point;
  return treeKeys.has(`${row},${col}`);
}

let counter2 = 0;

for (const a of trees) {
  for (const b of trees) {
    if (a === b) continue;
    const [x, y] = [b.row - a.row, b.col - a.col];
    const c: Point = { row: b.row + y, col: b.col + -x };
    const d: Point = { row: a.row + y, col: a.col + -x };

    if (isTree(c) && isTree(d)) {
      counter2++;
    }
  }
}

console.log(counter2 / 4);
