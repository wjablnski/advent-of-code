const input = {
  seed: 'bwqmgcjh',
  start: 1334,
  length: 16,
};

const { seed, start, length } = input;

let extendedSeed = seed;
const minimumSeedLength = start + length;
let n = 1;

// a b c d e
// 0 1 2 3 4

// n = 1 slice(0, 1)
// seed[0]

// n = 2 slice(1, 3)
// seed[1] i seed[2]

// n = 3 slice(2, 5)
// seed[2] i seed[3] i seed[4]

while (extendedSeed.length < minimumSeedLength) {
  const nLettersFromExtendedSeed = extendedSeed.slice(n - 1, n - 1 + n);
  extendedSeed += nLettersFromExtendedSeed.split('').reverse().join('');
  n++;
}

console.log(extendedSeed);

console.log(extendedSeed.slice(start - 1, minimumSeedLength - 1));
