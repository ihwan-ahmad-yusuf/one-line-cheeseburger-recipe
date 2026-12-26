import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Sesame bun, 2 oz thin beef patty, American cheese, dill pickles, minced onion, ketchup and mustard; steam bun, griddle patty, melt cheese, stack hot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
