import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Soft sesame bun, thin seared beef patty, American cheese, dill pickles, minced onion, ketchup and mustard; steam bun, melt cheese, stack hot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
