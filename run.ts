// Usage: npm run day 1   ->  runs day1/day1.ts
const day = process.argv[2];
if (!day) {
  console.error("Usage: npm run day <number>");
  process.exit(1);
}
await import(`./day${day}/day${day}.ts`);
