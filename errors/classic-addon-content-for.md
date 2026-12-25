---
title: "A classic addon changes the config module or the app's boot script"
stage: build
messages:
  - text: |-
      Your app uses at least one classic addon that provides content-for 'config-module'. This is no longer supported.
                With Embroider, you have full control over the config module, so classic addons no longer need to modify it under the hood.
                The following code is included via content-for 'config-module':

                ${configModule}

                1. If you want to keep the same behavior, add it to the app/environment.js.
                2. Once app/environment.js has the content you need, remove the present error by setting "useAddonConfigModule" to false in the build options.
    package: "@embroider/compat"
    versions: ">=4.0.0"
  - text: |-
      Your app uses at least one classic addon that provides content-for 'app-boot'. This is no longer supported.
              With Embroider, you have full control over the app-boot script, so classic addons no longer need to modify it under the hood.
              The following code is used for your app boot:

              ${appBoot}

              1. If you want to keep the same behavior, copy and paste it to the app-boot script included in app/index.html.
              2. Once app/index.html has the content you need, remove the present error by setting "useAddonAppBoot" to false in the build options.
    package: "@embroider/compat"
    versions: ">=4.0.0"
fixes:
  - kind: change-code
    steps: |
      Find the addon with `grep -rl "config-module\|app-boot" node_modules/*/index.js`, and remove it or upgrade it. With Vite, you own both places:

      - `app/config/environment.js` reads the config
      - the `<script type="module">` in `index.html` starts the app

      Copy the code that the message prints to that place. Then turn the check off:

      ```js
      // ember-cli-build.js
      return compatBuild(app, buildOnce, {
        useAddonAppBoot: false,
        useAddonConfigModule: false,
      });
      ```
reproductions:
  - packages:
      ember-cli: "7.5.0"
      ember-source: "7.5.0"
      "@embroider/compat": "4.1.30"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D @embroider/compat@4.1.30
    files:
      lib/my-addon/package.json: |
        {
          "name": "my-addon",
          "keywords": ["ember-addon"]
        }
      lib/my-addon/index.js: |
        'use strict';

        module.exports = {
          name: 'my-addon',

          contentFor(type) {
            return type === 'app-boot' ? '// my-addon' : '';
          },
        };
    run: |
      npm pkg set "ember-addon.paths[]=lib/my-addon"
      pnpm build
---

With Vite, `index.html` and the config module are files in your app. An addon can no longer change them behind your back.
