---
title: The Rollup build of a v2 addon can't find a TypeScript or gjs file
stage: build
messages:
  - text: 'RollupError: Could not resolve "./${path}" from "src/${file}"'
    package: rollup
    note: "Seen with rollup 4.53.3 and 4.71.1."
fixes:
  - kind: change-code
    steps: |
      Write the extension of the source file in every relative import.

      ```diff
      -import size from "./size";
      +import size from "./size.ts";
      ```

      TypeScript accepts this with `allowImportingTsExtensions` or `rewriteRelativeImportExtensions`.
  - kind: change-code
    when: The addon imports its own files by package name
    steps: |
      Change those to relative imports as well. Rollup only warns about them, with `Unresolved dependencies`, and leaves them as they are.

      ```diff
      -import size from "my-addon/utils/size";
      +import size from "../utils/size.ts";
      ```
reproductions:
  - packages:
      "@embroider/addon-dev": "8.7.0"
      rollup: "4.71.1"
    project: |
      mkdir my-addon
      cd my-addon
      npm init --yes
      npm install @embroider/addon-dev@8.7.0 rollup@4.71.1 @rollup/plugin-babel@7.2.1 @babel/core@7.29.21 @babel/plugin-transform-typescript@7.29.20
    files:
      src/components/card.ts: |
        import size from "./size";

        export default size;
      src/components/size.ts: |
        export default 1 as number;
      rollup.config.mjs: |
        import { babel } from "@rollup/plugin-babel";
        import { Addon } from "@embroider/addon-dev/rollup";

        const addon = new Addon({ srcDir: "src", destDir: "dist" });

        export default {
          output: addon.output(),
          plugins: [
            addon.publicEntrypoints(["**/*.js"]),
            addon.dependencies(),
            babel({
              extensions: [".js", ".ts"],
              babelHelpers: "bundled",
              plugins: ["@babel/plugin-transform-typescript"],
              configFile: false,
            }),
          ],
        };
    run: npx rollup --config
---

ember-cli compiles a v1 addon to `.js` files first, and then looks for the imports without an extension. Rollup starts from the source files, and an import without an extension only finds a `.js` file.
