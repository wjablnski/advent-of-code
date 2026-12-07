import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const input = readFileSync(join(import.meta.dirname, 'data.txt'), 'utf8').trim();

const road = 'roygbv';

function solve(waypoints: string) {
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

function calculateDistance(a: string, b: string) {
  const indexA = road.indexOf(a);
  const indexB = road.indexOf(b);
  let steps = indexB - indexA;
  if (steps <= 0) steps += 6;
  return steps;
}

function solve2(waypoints: string) {
  const programColorsWithCount = new Map<string, number>();
  for (const color of input) {
    programColorsWithCount.set(color, (programColorsWithCount.get(color) ?? 0) + 1);
  }

  let currentColor = 'r';
  let distance = 0;

  for (const _ of waypoints) {
    let longestDistance = 0;
    let bestColor = '';
    for (const [color, count] of programColorsWithCount.entries()) {
      if (count > 0) {
        const currentDistance = calculateDistance(currentColor, color);
        if (longestDistance < currentDistance) {
          longestDistance = currentDistance;
          bestColor = color;
        }
      }
    }
    distance += longestDistance;
    programColorsWithCount.set(bestColor, programColorsWithCount.get(bestColor)! - 1);
    currentColor = bestColor;
  }
  return distance;
}

console.log(solve2(input));
