import { ids } from "./input.ts";

const multiply: (numbers: number[]) => number = (numbers) =>
  numbers.reduce((product, n) => product * n, 1);

const getTopThree: (numbers: number[]) => number[] = (numbers) =>
  numbers.slice(0, 3);

const uniqueIds: number[] = [...new Set(ids)];

const countOfIds: { [key: number]: number } = {};
uniqueIds.forEach((id) => {
  countOfIds[id] = ids.filter((x) => x === id).length;
});

const sortIdsByCount = (ids: number[], ascending: boolean): number[] =>
  [...ids].sort((a, b) => {
    const difference = countOfIds[a] - countOfIds[b];
    return ascending ? difference : -difference;
  });

const idsByFrequency: number[] = Object.keys(countOfIds).map(Number);

const sortedDescending: number[] = sortIdsByCount(idsByFrequency, false);
const sortedAscending: number[] = sortIdsByCount(idsByFrequency, true);

const topThree: number[] = getTopThree(sortedDescending);
const bottomThree: number[] = getTopThree(sortedAscending);

const topThreeMultiplied: number = multiply(topThree);
const bottomThreeMultiplied: number = multiply(bottomThree);

console.log(`The answer to part 1 is: ${topThreeMultiplied}`);
console.log(`The answer to part 2 is: ${bottomThreeMultiplied}`);
