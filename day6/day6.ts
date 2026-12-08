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

console.log(connections);

while (connections.size > 1) {
  const frame: string[] = [];

  for (const connection of connections) {
    const neighbourLength = connection[1].length;
    console.log(connection, neighbourLength);
    if (neighbourLength < 4) frame.push(connection[0]);
  }

  console.log(frame);
  for (let i = 0; i < frame.length; i++) {
    if (connections.has(frame[i])) {
      connections.delete(frame[i]);

      for (const connection of connections) {
        if (connection[1].includes(frame[i])) {
          connections.set(
            connection[0],
            connection[1].filter((n) => n != frame[i]),
          );
        }
      }
    }
  }

  console.log(connections);
}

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
