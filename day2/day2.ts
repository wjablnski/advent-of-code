import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const input = readFileSync(join(import.meta.dirname, 'data.txt'), 'utf8').trim();

function solve(waypoints: string) {
  const road = 'roygbv';

  let current = 0;
  let distance = 0;

  for (const waypoint of waypoints) {
    const target = road.indexOf(waypoint);

    let steps = target - current;
    if (steps <= 0) steps += 6;

    distance += steps;
    current = target;
  }
  return distance;
}

console.log(solve(input));

// start
// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
// ^

// 1 step = distance 1
// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
//  ^

// 2 step = distance 3
// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
//     ^
