---
title: "WarpDrive is not set up in the build"
stage: build
messages:
  - text: "Cannot read properties of undefined (reading 'deprecations')"
    package: "@warp-drive/core"
    note: "The error names a file in `@warp-drive/*` or `@ember-data/*`, and the stack goes through `@embroider/macros`."
fixes:
  - kind: change-config
    steps: |
      Call `setConfig` in `ember-cli-build.mjs`, before `compatBuild`.

      ```js
      import { dirname } from "node:path";
      import { fileURLToPath } from "node:url";
      import EmberApp from "ember-cli/lib/broccoli/ember-app.js";
      import { compatBuild } from "@embroider/compat";
      import { buildOnce } from "@embroider/vite";
      import { setConfig } from "@warp-drive/core/build-config";

      export default async function (defaults) {
        const app = new EmberApp(defaults, {});

        setConfig(app, dirname(fileURLToPath(import.meta.url)), {
          compatWith: "5.8",
        });

        return compatBuild(app, buildOnce);
      }
      ```
reproductions:
  - packages:
      ember-cli: "7.5.0"
      ember-source: "7.5.0"
      "@warp-drive/core": "5.8.2"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D @warp-drive/core@5.8.2
    files:
      ember-cli-build.mjs: |
        import EmberApp from 'ember-cli/lib/broccoli/ember-app.js';
        import { compatBuild } from '@embroider/compat';
        import { buildOnce } from '@embroider/vite';

        export default async function (defaults) {
          const app = new EmberApp(defaults, {});

          return compatBuild(app, buildOnce, { staticInvokables: true });
        }
    run: pnpm build
related:
  - actions-name-clash
---

The packages of WarpDrive contain macros that read this config while the app builds. The app blueprint of ember-cli has the call, and it is easy to lose when you replace the file.
