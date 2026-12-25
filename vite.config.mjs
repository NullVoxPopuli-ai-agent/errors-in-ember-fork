import { defineConfig } from "vite";
import { ember } from "@nullvoxpopuli/ember-vite";
import { emberSsg } from "vite-ember-ssr/vite-plugin";
import { scopedCSS } from "ember-scoped-css/vite";

import { loadEntries } from "./lib/load.ts";
import { blueprintVersions, errorEntries, notFoundPage } from "./lib/vite.ts";

const pages = loadEntries("errors").map((entry) => `errors/${entry.slug}`);

export default defineConfig({
  plugins: [
    errorEntries("errors"),
    blueprintVersions("blueprints.json", "errors"),
    ember(),
    emberSsg({ routes: ["index", "404", ...pages], ssrEntry: "app/app-ssr" }),
    scopedCSS(),
    notFoundPage(),
  ],
});
