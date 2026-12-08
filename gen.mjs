// Writes x.json: N NUL bytes (default 20000), then a small JSON object.
import { writeFileSync } from "node:fs";
const n = Number(process.argv[2] ?? 20000);
writeFileSync("x.json", Buffer.concat([Buffer.alloc(n), Buffer.from('{"a":1,"a":2}')]));
console.log(`x.json: ${n} NUL bytes`);
