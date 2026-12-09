import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const input = readFileSync(join(import.meta.dirname, 'data.txt'), 'utf8')
  .trim()
  .split('\n');

type Point = [number, number];
const instructions = new Map<string, string>();

for (const index in input) {
  const [point, instruction] = input[index].split(' is');
  instructions.set(point, instruction);
}

console.log(instructions);

function from(X: Point, translate: string[]): Point {
  return [X[0] + Number(translate[0]), X[1] + Number(translate[1])];
}

function midpoint(X: Point, Y: Point): Point {
  const newX = (X[0] + Y[0]) / 2;
  const newY = (X[1] + Y[1]) / 2;
  return [newX, newY];
}

function operation(pointName: string): Point {
  const instruciton = instructions.get(pointName)!;
  if (instruciton.includes('at')) {
    const [x, y] = instruciton.split('at ')[1].split(',').map(Number);
    return [x, y];
  }

  if (instruciton.includes('between')) {
    const [firstPoint, secondPoint] = instruciton.split(' between ')[1].split(' and ');
    const firstPointCords = operation(firstPoint);
    const secondPointCords = operation(secondPoint);
    return midpoint(firstPointCords, secondPointCords);
  }

  if (instruciton.includes('from')) {
    const [translate, point] = instruciton.split(' from ');
    const pointCords = operation(point);
    return from(pointCords, translate.split(','));
  }

  throw new Error(`Nieznana instrukcja: ${instruciton}`);
}

console.log(operation('SHOVEL'));
