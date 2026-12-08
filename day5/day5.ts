import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const buttons = readFileSync(join(import.meta.dirname, 'data.txt'), 'utf8').trim();

// console.log(buttons);

const arrayOfButtons = [...buttons]
  .filter((button) => button !== '[' && button !== ']')
  .join('')
  .split(' ');

// [A]
function addToDisplay(display: string, button: string) {
  return display === '0' ? button : display + button;
}

// [*A]
function multiplyDisplayValue(display: string, button: string) {
  return String(Number(display) * Number(button));
}

// [/A]
function divideDisplayValue(display: string, button: string) {
  return String(Math.floor(Number(display) / Number(button)));
}

// [A->B]
function replaceDisplayValue(display: string, from: string, to: string) {
  return display.replaceAll(from, to);
}

// [oct]
function replaceDisplayWithOctalRepresentation(display: string) {
  return Number(display).toString(8);
}

// [bksp]
function removeDigitFromDisplay(display: string) {
  return display.slice(0, -1) || '0';
}

function operation(display: string, button: string): string {
  if (button.startsWith('*')) return multiplyDisplayValue(display, button.slice(1));
  if (button.startsWith('/')) return divideDisplayValue(display, button.slice(1));
  if (button.includes('->')) {
    const [from, to] = button.split('->');
    return replaceDisplayValue(display, from, to);
  }
  if (button === 'oct') return replaceDisplayWithOctalRepresentation(display);
  if (button === 'bksp') return removeDigitFromDisplay(display);
  return addToDisplay(display, button);
}

const numbersSet = new Set<number>();

for (const a of arrayOfButtons) {
  const afterA = operation('0', a);
  numbersSet.add(Number(afterA));
  for (const b of arrayOfButtons) {
    const afterB = operation(afterA, b);
    numbersSet.add(Number(afterB));
    for (const c of arrayOfButtons) {
      numbersSet.add(Number(operation(afterB, c)));
    }
  }
}

console.log([...numbersSet].reduce((prev, current) => prev + current, 0));

// part2

function operation2(display: string, button: string): string {
  if (button.startsWith('*')) return multiplyDisplayValue(display, button.slice(1));
  if (button.startsWith('/')) return divideDisplayValue(display, button.slice(1));
  if (button.includes('->')) {
    const [from, to] = button.split('->');
    return replaceDisplayValue(display, from, to);
  }
  if (button === 'oct') return replaceDisplayWithOctalRepresentation(display);
  if (button === 'bksp') return removeDigitFromDisplay(display);
  return addToDisplay(display, button);
}

const toVisit = ['0'];

const numberSet2 = new Set<number>();

while (toVisit.length != 0) {
  const element = toVisit.pop()!;
  for (const a of arrayOfButtons) {
    const newToVisit = operation2(element, a).length > 4 ? element : operation2(element, a);

    if (!numberSet2.has(Number(newToVisit))) {
      numberSet2.add(Number(newToVisit));
      toVisit.push(newToVisit);
    }
  }
}

console.log([...numberSet2].reduce((prev, current) => prev + current, 0));
