import { ids } from "./input.ts";

const uniqueIds: number[] = [...new Set(ids)];

const countOfInstances: { [key: number]: number } = {};
uniqueIds.forEach((id) => {
  countOfInstances[id] = ids.filter((x) => x === id).length;
});

const sortedDescending: number[] = Object.keys(countOfInstances)
  .map(Number)
  .sort((a, b) => countOfInstances[b] - countOfInstances[a]);

const topThree: number[] = sortedDescending.slice(0, 3);

const topThreeMultiplied: number = topThree.reduce(
  (multiplier, id) => multiplier * id,
  1,
);

console.log(`The answer to part 1 is: ${topThreeMultiplied}`);

const sortedAscending: number[] = Object.keys(countOfInstances)
  .map(Number)
  .sort((a, b) => countOfInstances[a] - countOfInstances[b]);

const bottomThree: number[] = sortedAscending.slice(0, 3);

const bottomThreeMultiplied: number = bottomThree.reduce(
  (multiplier, id) => multiplier * id,
  1,
);

console.log(`The answer to part 2 is: ${bottomThreeMultiplied}`);
