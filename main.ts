import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = readdirSync(input)[0];
const data = readFileSync(input + "/" + file);
const swapped = data.map((byte) =>
  (byte | 32) > 96 && (byte | 32) < 123 ? byte ^ 32 : byte,
);

writeFileSync(output + "/" + file.replace(".in", ".out"), swapped);
