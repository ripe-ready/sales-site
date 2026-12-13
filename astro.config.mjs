// @ts-check
import { defineConfig } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
// Styles are inlined and scripts are `is:inline`, so `dist/index.html` is one self-contained file
// that can be published as a Claude artifact.
export default defineConfig({
  build: { inlineStylesheets: "always" },
});
