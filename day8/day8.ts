const input = {
  seed: 'bwqmgcjh',
  start: 1334 + 100000000000000,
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

// while (extendedSeed.length < minimumSeedLength) {
//   const nLettersFromExtendedSeed = extendedSeed.slice(n - 1, n - 1 + n);
//   extendedSeed += nLettersFromExtendedSeed.split('').reverse().join('');
//   n++;
// }

// console.log(extendedSeed);

// console.log(extendedSeed.slice(start - 1, minimumSeedLength - 1));

// part2
let password = '';

for (let i = 0; i < length; i++) {
  let p = start - 1 + i;

  while (p >= seed.length) {
    n = 0;
    let lenghtAfterNSteps = seed.length;

    while (lenghtAfterNSteps <= p) {
      n++;
      lenghtAfterNSteps = seed.length + (n * (n + 1)) / 2;
    }

    const chunkStart = seed.length + ((n - 1) * n) / 2;
    const indexInChunk = p - chunkStart;
    p = 2 * n - 2 - indexInChunk;
  }

  password += seed[p];
}

console.log(password);
