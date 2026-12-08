import { ids } from "./input.ts";

const uniqueIds: number[] = [...new Set(ids)];

const countOfInstances: { [key: number]: number } = {};
uniqueIds.forEach((id) => {
  countOfInstances[id] = ids.filter((x) => x === id).length;
});

const sortedCountOfInstances: number[] = Object.keys(countOfInstances)
  .map(Number)
  .sort((a, b) => countOfInstances[b] - countOfInstances[a]);

const top3: number[] = sortedCountOfInstances.slice(0, 3);

const answer: number = top3.reduce((multiplier, id) => multiplier * id, 1);

console.log(`The answer is: ${answer}`);
