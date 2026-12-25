---
title: "The macros config was changed too late"
stage: build
messages:
  - text: "attempted to set config after we have already emitted our config"
    package: "@embroider/macros"
    versions: ">=0.0.12 <0.14.0"
  - text: "[Embroider:MacrosConfig] attempted to set config after configs have been finalized from: '${fromPath}'"
    package: "@embroider/macros"
    versions: ">=0.14.0"
  - text: "attempted to call useMerger after we have already emitted our babel config"
    package: "@embroider/macros"
    versions: ">=0.0.7 <0.0.12"
  - text: "attempted to call useMerger after we have already emitted our config"
    package: "@embroider/macros"
    versions: ">=0.0.12 <0.14.0"
  - text: "[Embroider:MacrosConfig] attempted to call useMerger after configs have been finalized"
    package: "@embroider/macros"
    versions: ">=0.14.0"
  - text: "[Embroider:MacrosConfig] attempted to set global config after configs have been finalized from: '${fromPath}'"
    package: "@embroider/macros"
    versions: ">=0.16.0"
  - text: "[Embroider:MacrosConfig] cannot read userConfigs until MacrosConfig has been finalized."
    package: "@embroider/macros"
    versions: ">=0.14.0"
  - text: "[Embroider:MacrosConfig] attempted to enablePackageDevelopment after configs have been finalized"
    package: "@embroider/macros"
    versions: ">=0.20.0"
  - text: "[Embroider:MacrosConfig] attempted to enableRuntimeMode after configs have been finalized"
    package: "@embroider/macros"
    versions: ">=0.20.0"
  - text: "conflicting mergers registered for package ${targetPackageName} at ${root}. See ${fromPath} and ${fromPath}."
    package: "@embroider/macros"
    versions: ">=0.0.7 <0.14.0"
  - text: "[Embroider:MacrosConfig] conflicting mergers registered for package ${targetPackageName} at ${root}. See ${fromPath} and ${fromPath}."
    package: "@embroider/macros"
    versions: ">=0.14.0"
  - text: "[Embroider:MacrosConfig] attempted to set importSyncImplementation after configs have been finalized"
    package: "@embroider/macros"
    versions: ">=0.38.0 <1.17.0 || >=1.18.3"
fixes:
  - kind: change-config
    steps: |
      Set the options where the app is created, in `ember-cli-build.js`:

      ```js
      const app = new EmberApp(defaults, {
        "@embroider/macros": { setConfig: { "my-addon": { theme: "dark" } } },
      });
      ```

      If the message names an addon, it sets its config after its `included` hook. Upgrade it. Two copies of `@embroider/macros` can cause this as well, so check `pnpm why @embroider/macros`.
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@embroider/macros": "1.21.4"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 @embroider/macros@1.21.4
    files:
      babel.config.js: |
        import { buildMacros } from "@embroider/macros/babel";

        let config;
        const macros = buildMacros({
          configure(value) {
            config = value;
          },
        });

        config.setConfig(import.meta.filename, "repro", { cart: true });

        export default {
          plugins: [
            ["babel-plugin-ember-template-compilation", { transforms: [...macros.templateMacros] }],
            ["module:decorator-transforms", { runtime: { import: import.meta.resolve("decorator-transforms/runtime-esm") } }],
            ...macros.babelMacros,
          ],
        };
    run: pnpm build
---

All packages share one config. It is closed when the build starts, because code may already have used it.
