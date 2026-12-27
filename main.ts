import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const data = readFileSync(input + "/" + name);
const swapped = data.map((byte) =>
  (byte | 32) > 96 && (byte | 32) < 123 ? byte ^ 32 : byte,
);

writeFileSync(output + "/" + name.replace(".in", ".out"), swapped);
