// Prints the number of diagnostics in out.json.
import { readFileSync } from "node:fs";
const out = JSON.parse(readFileSync("out.json", "utf8"));
console.log(`diagnostics: ${out.diagnostics?.length}`);
