import { defineConfig } from "vite";
import { ember } from "@nullvoxpopuli/ember-vite";
import { emberSsg } from "vite-ember-ssr/vite-plugin";
import { scopedCSS } from "ember-scoped-css/vite";

export default defineConfig({
  plugins: [ember(), emberSsg({ routes: ["index"], ssrEntry: "app/app-ssr" }), scopedCSS()],
});
