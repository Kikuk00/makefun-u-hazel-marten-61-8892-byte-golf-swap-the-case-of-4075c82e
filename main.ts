import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
const swapped = data.map((byte) =>
  (byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122) ? byte ^ 32 : byte,
);
writeFileSync("/output/" + name.replace(".in", ".out"), swapped);
