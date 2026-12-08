# Biome lint memory with NUL bytes in JSON

Reproduction for https://github.com/biomejs/biome/issues/13687.

## Run

```sh
npm install
node gen.mjs 2000 && /usr/bin/time -l node_modules/@biomejs/cli-darwin-arm64/biome lint --reporter=rdjson x.json > out.json; node count.mjs
node gen.mjs 20000 && /usr/bin/time -l node_modules/@biomejs/cli-darwin-arm64/biome lint --reporter=rdjson x.json > out.json; node count.mjs
```

On Linux or Windows, use the binary of your platform under `node_modules/@biomejs/`.

`gen.mjs` writes `x.json`: N NUL bytes, then `{"a":1,"a":2}`. `count.mjs` prints the number of diagnostics in `out.json`.

## Result

Biome 2.5.6, macOS arm64, peak memory footprint from `/usr/bin/time -l`:

| NUL bytes | Diagnostics | Peak footprint |
|---|---|---|
| 2,000 | 2,002 | 20 MB |
| 20,000 | 20,002 | 474 MB |

Ten times the input costs 23 times the memory. At 1.1 MB of NUL bytes the process reached 56 GB before we stopped it.
