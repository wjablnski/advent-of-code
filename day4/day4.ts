import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const barcodes = readFileSync(join(import.meta.dirname, 'data.txt'), 'utf8')
  .trim()
  .split('\n');

const BarcodeValues = {
  Red: 'r',
  Orange: 'o',
  Yellow: 'y',
  Green: 'g',
  Blue: 'b',
  Violet: 'v',
  IllegibleColor: '?',
} as const;

type BarcodeValue = (typeof BarcodeValues)[keyof typeof BarcodeValues];

// o??v???y

// pozycja:  0 1 2 3 4 5 6 7
// znak:     o ? ? v ? ? ? y

// o ? ?
// v ? ?
// ? y

console.log(barcodes);
let sum = 0;

function calculatePatternLength(symbols: BarcodeValue[]) {
  const numberOfUniqueValues = new Set(symbols.filter((symbol) => symbol !== BarcodeValues.IllegibleColor)).size || 1;
  console.log(symbols);

  let patternLength = numberOfUniqueValues;
  let conflict = false;

  do {
    conflict = false;
    const placeholder = Array<BarcodeValue>(patternLength).fill(BarcodeValues.IllegibleColor);
    // console.log(placeholder);
    for (let i = 0; i < symbols.length; i++) {
      const column = i % patternLength;
      // console.log(column, symbols[i]);
      if (symbols[i] !== BarcodeValues.IllegibleColor && placeholder[column] === BarcodeValues.IllegibleColor) {
        placeholder[column] = symbols[i];
      }
      if (placeholder[column] === symbols[i]) continue;
      if (symbols[i] !== BarcodeValues.IllegibleColor) {
        conflict = true;
        patternLength++;
        break;
      }
    }
    // console.log(patternLength);
  } while (conflict);

  return patternLength;
}

for (const barcode of barcodes) {
  sum += calculatePatternLength([...barcode] as BarcodeValue[]);
}

console.log(sum);

// part2

const barcode2 = [...barcodes.join('')] as BarcodeValue[];

console.log(calculatePatternLength(barcode2));
