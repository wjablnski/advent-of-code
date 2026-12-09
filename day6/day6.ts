import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const lights = readFileSync(join(import.meta.dirname, 'data.txt'), 'utf8').trim();

// console.log(lights);
const lightWithConnectedLights = lights.split('\n');
const connections = new Map<string, string[]>();

for (const light in lightWithConnectedLights) {
  const connection = lightWithConnectedLights[light];
  const [connectionKey, x] = connection.split('-');
  const otherConnections = x.split(',');
  const neighbours = otherConnections;
  const existing = connections.get(connectionKey) ?? [];
  existing.push(...neighbours);
  connections.set(connectionKey, existing);

  for (let i = 0; i < otherConnections.length; i++) {
    const neighbour = otherConnections[i];
    const existing = connections.get(neighbour) ?? [];
    existing.push(connectionKey);
    connections.set(neighbour, existing);
  }
}

// console.log(connections);

// while (connections.size > 1) {
//   const frame: string[] = [];

//   for (const connection of connections) {
//     const neighbourLength = connection[1].length;
//     console.log(connection, neighbourLength);
//     if (neighbourLength < 4) frame.push(connection[0]);
//   }

//   console.log(frame);
//   for (let i = 0; i < frame.length; i++) {
//     if (connections.has(frame[i])) {
//       connections.delete(frame[i]);

//       for (const connection of connections) {
//         if (connection[1].includes(frame[i])) {
//           connections.set(
//             connection[0],
//             connection[1].filter((n) => n != frame[i]),
//           );
//         }
//       }
//     }
//   }

//   console.log(connections);
// }

// 4--9--2
// |  |  |
// 1--6--5
// |  |  |
// 3--8--7

// A--B--C
// |  |  |
// D--E--F
// |  |  |
// G--H--I

// narozniki
// A : 2
// C : 2
// G : 2
// I : 2

// boki
// B : 3
// F : 3
// H : 3
// D : 3

// srodek
// E : 4

// part2
// y= 0:   4(0,0)  9(1,0)  2(2,0)
// y= 1:   1(0,1)  6(1,1)  5(2,1)
// y= 2:   3(0,2)  8(1,2)  7(2,2)

// const lightsMap = new Map<string, string[]>();

// for (const [key, neighbour] of connections) {
//   console.log(key);
//   console.log(neighbour);
//   if (neighbour.length === 2) {
//     lightsMap.set(key, neighbour);
//   }
// }

// console.log(lightsMap);
// console.log(connections);

const cords = new Map<string, [number, number]>();
console.log(connections);
const cornerWithNeighbours = connections.entries().find(([, neighbours]) => neighbours.length === 2)!;
const [corner, neighbours] = cornerWithNeighbours;
console.log(corner);
console.log(neighbours);
cords.set(corner, [0, 0]);

cords.set(neighbours[0], [1, 0]);
cords.set(neighbours[1], [0, 1]);

console.log(cords);

let current = neighbours[0];

while (connections.get(current)?.length !== 2) {
  const currentNeighbours = connections.get(current);

  for (const currentN of currentNeighbours!) {
    if (!cords.has(currentN) && connections.get(currentN)!.length < 4) {
      const currentX = cords.get(current)![0];
      cords.set(currentN, [currentX + 1, 0]);
      current = currentN;
      break;
    }
  }
}

let y = 0;
do {
  for (const [key, [x, ky]] of cords) {
    if (ky === y) {
      console.log(key, [x, ky]);
      const below = connections.get(key)!.find((n) => !cords.has(n));
      if (below) {
        cords.set(below, [x, y + 1]);
      }
    }
  }
  y++;
} while (cords.size !== connections.size);

type Point = [number, number];

const transforms: ((p: Point) => Point)[] = [
  ([x, y]) => [x, y],
  ([x, y]) => [-x, y],
  ([x, y]) => [x, -y],
  ([x, y]) => [-x, -y],
  ([x, y]) => [y, x],
  ([x, y]) => [-y, x],
  ([x, y]) => [y, -x],
  ([x, y]) => [-y, -x],
];

const target1: [number, number] = [47, 30];
const target2: [number, number] = [29, 59];
const target3: [number, number] = [56, 35];

const light1 = cords.get('1')!;
const light2 = cords.get('2')!;
const light3 = cords.get('3')!;

for (const t of transforms) {
  const [x1, y1] = t(light1);
  const dx = target1[0] - x1;
  const dy = target1[1] - y1;

  const place = (light: Point): string => {
    const [x, y] = t(light);
    return `${x + dx},${y + dy}`;
  };

  if (place(light2) === target2.join(',') && place(light3) === target3.join(',')) {
    console.log(place(cords.get('2026')!));
    break;
  }
}
