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
