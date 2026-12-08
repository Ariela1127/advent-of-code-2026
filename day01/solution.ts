import { ids } from "./input.ts";

const uniqueIds: number[] = [...new Set(ids)];

const countOfIds: { [key: number]: number } = {};
uniqueIds.forEach((id) => {
  countOfIds[id] = ids.filter((x) => x === id).length;
});

const idsByFrequency: number[] = Object.keys(countOfIds).map(Number);

const sortedDescending: number[] = idsByFrequency.sort(
  (a, b) => countOfIds[b] - countOfIds[a],
);

const topThree: number[] = sortedDescending.slice(0, 3);

const multiply: (numbers: number[]) => number = (numbers) =>
  numbers.reduce((product, n) => product * n, 1);

const sortedAscending: number[] = idsByFrequency.sort(
  (a, b) => countOfIds[a] - countOfIds[b],
);

const bottomThree: number[] = sortedAscending.slice(0, 3);

const topThreeMultiplied: number = multiply(topThree);
const bottomThreeMultiplied: number = multiply(bottomThree);

console.log(`The answer to part 1 is: ${topThreeMultiplied}`);
console.log(`The answer to part 2 is: ${bottomThreeMultiplied}`);
