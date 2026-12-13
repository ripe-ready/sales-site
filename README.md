# Ready Ripe — sales site

Astro + TypeScript.

```sh
pnpm install
pnpm dev     # http://localhost:4321
pnpm build   # output in dist/
```

Released into the public domain under the Unlicense — see [LICENCE](LICENCE).

## Publishing as a Claude artifact

`pnpm build` writes one self-contained `dist/index.html` (styles and scripts inlined, no external requests). Ask Claude to republish that file to the "RipeReady" artifact (slug `aeee721a-b799-4bf9-9f27-d4aceb98c3bd`).
