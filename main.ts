import * as fs from "node:fs";

// A dog's one-line Yelp review of the doorbell.
// Five stars: the doorbell is the dog's favourite colleague — it summons
// strangers to bark at, and the stranger is usually pizza.
const LINE =
  "Five stars. It rings, I save the house from a stranger, and the stranger is always pizza \u2014 I am the only security system here that works for tips.";

try {
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error(err);
  process.exit(1);
}
