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

## Hosting

Pushing to `main` builds the site and deploys it to GitHub Pages at
https://ripe-ready.github.io/sales-site/ (`.github/workflows/pages.yml`).
The "Download for Android" button links to the latest release of
[ripe-ready/android-app](https://github.com/ripe-ready/android-app/releases).
