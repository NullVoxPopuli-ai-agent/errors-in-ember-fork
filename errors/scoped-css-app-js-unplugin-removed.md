---
title: "The webpack config of ember-scoped-css is for 0.20 or older"
stage: build
messages:
  - text: "Cannot read properties of undefined (reading 'webpack')"
    package: "node"
    note: "With ember-scoped-css 0.21.0 or newer, which has no `appJsUnplugin`. The config has `appJsUnplugin.webpack(…)`."
  - text: "Line ${line}: Unexpected token ILLEGAL"
    package: "ember-scoped-css"
    versions: ">=0.10.0 <0.21.0"
    note: "Inside of an `UnhandledPromiseRejection`. Seen with 0.18.0 and 0.20.0, with `appJsUnplugin` and @embroider/webpack 4."
fixes:
  - kind: realign-dependencies
    packages:
      ember-scoped-css: "0.24.3"
      ember-scoped-css-compat: "^10.2.3"
    steps: |
      In `ember-cli-build.js`, remove `appJsUnplugin` and the rule with `app-dependency-loader`. Keep only the loader for CSS:

      ```js
      return require("@embroider/compat").compatBuild(app, Webpack, {
        packagerOptions: {
          webpackConfig: {
            module: {
              rules: [
                {
                  test: /\.css$/,
                  use: [{ loader: require.resolve("ember-scoped-css/build/app-css-loader") }],
                },
              ],
            },
          },
        },
      });
      ```

      `ember-scoped-css-compat` is needed here too. Without it the build passes, but the styles do not apply.
affects:
  - packages:
      ember-scoped-css: ">=0.10.0 <2.0.0"
      "@embroider/webpack": "*"
conflicts:
  - packages:
      ember-scoped-css: "<0.21.0"
      "@embroider/webpack": ">=4.0.0"
reproductions:
  - title: "With 0.24"
    packages:
      ember-source: "5.12.0"
      ember-scoped-css: "0.24.3"
      ember-scoped-css-compat: "10.2.3"
      "@embroider/compat": "3.9.4"
      "@embroider/core": "3.5.10"
      "@embroider/webpack": "4.1.2"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-scoped-css@0.24.3 ember-scoped-css-compat@10.2.3 @embroider/compat@3.9.4 @embroider/core@3.5.10 @embroider/webpack@4.1.2
    files:
      app/components/card.js: |
        import Component from '@glimmer/component';

        export default class Card extends Component {}
      app/components/card.hbs: |
        <p class="hi">Hello</p>
      app/components/card.css: |
        .hi {
          color: red;
        }
      app/templates/application.hbs: |
        <Card />
      ember-cli-build.js: |
        'use strict';

        const EmberApp = require('ember-cli/lib/broccoli/ember-app');

        module.exports = async function (defaults) {
          const { appJsUnplugin } = await import('ember-scoped-css/build');
          const app = new EmberApp(defaults, {});
          const { Webpack } = require('@embroider/webpack');

          return require('@embroider/compat').compatBuild(app, Webpack, {
            packagerOptions: {
              webpackConfig: {
                plugins: [appJsUnplugin.webpack({ appDir: __dirname })],
              },
            },
          });
        };
    run: npx ember build
  - title: "With 0.18"
    packages:
      ember-source: "5.12.0"
      ember-scoped-css: "0.18.0"
      "@embroider/compat": "3.9.4"
      "@embroider/core": "3.5.10"
      "@embroider/webpack": "4.1.2"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-scoped-css@0.18.0 @embroider/compat@3.9.4 @embroider/core@3.5.10 @embroider/webpack@4.1.2
    files:
      app/components/card.js: |
        import Component from '@glimmer/component';

        export default class Card extends Component {}
      app/components/card.hbs: |
        <p class="hi">Hello</p>
      app/components/card.css: |
        .hi {
          color: red;
        }
      app/templates/application.hbs: |
        <Card />
      ember-cli-build.js: |
        'use strict';

        const EmberApp = require('ember-cli/lib/broccoli/ember-app');

        module.exports = async function (defaults) {
          const { appJsUnplugin } = await import('ember-scoped-css/build');
          const app = new EmberApp(defaults, {});
          const { Webpack } = require('@embroider/webpack');

          return require('@embroider/compat').compatBuild(app, Webpack, {
            packagerOptions: {
              webpackConfig: {
                plugins: [appJsUnplugin.webpack({ appDir: __dirname })],
              },
            },
          });
        };
    run: npx ember build
related:
  - scoped-css-without-classic-build
links:
  - title: "ember-scoped-css: which versions fit together"
    url: https://github.com/auditboard/ember-scoped-css#compatibility
---

Until 0.20, ember-scoped-css changed the class names in the compiled templates with a webpack plugin, `appJsUnplugin`. Since 0.21.0 the plugin is gone, and ember-scoped-css-compat does this work earlier in the build.
