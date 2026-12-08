import { ids } from "./input.ts";

const uniqueIds: number[] = [...new Set(ids)];

const countOfInstances: { [key: number]: number } = {};
uniqueIds.forEach((id) => {
  countOfInstances[id] = ids.filter((x) => x === id).length;
});

const sortedCountOfInstances: string[] = Object.keys(countOfInstances).sort(
  (a, b) => countOfInstances[parseInt(b)] - countOfInstances[parseInt(a)],
);

const top3: string[] = sortedCountOfInstances.slice(0, 3);

const answer: number = top3.reduce(
  (multiplier, id) => multiplier * parseInt(id),
  1,
);

console.log(`The answer is: ${answer}`);
