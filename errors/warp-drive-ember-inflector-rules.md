---
title: "WarpDrive does not read the rules of ember-inflector"
stage: runtime
messages:
  - text: |-
      WarpDrive/EmberData no longer uses ember-inflector for pluralization.
      Please `import { plural } from '@ember-data/request-utils/string';` instead to register a custom pluralization rule for use with EmberData.
    package: "@ember-data/request-utils"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `warp-drive.ember-inflector`."
  - text: |-
      WarpDrive/EmberData no longer uses ember-inflector for singularization.
      Please `import { singular } from '@ember-data/request-utils/string';` instead to register a custom singularization rule for use with EmberData.
    package: "@ember-data/request-utils"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `warp-drive.ember-inflector`."
  - text: |-
      WarpDrive/EmberData no longer uses ember-inflector for irregular rules.
      Please `import { irregular } from '@ember-data/request-utils/string';` instead to register a custom irregular rule for use with EmberData for '${single}' <=> '${plural}'.
    package: "@ember-data/request-utils"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `warp-drive.ember-inflector`."
  - text: |-
      WarpDrive/EmberData no longer uses ember-inflector for irregular rules.
      Please `import { irregular } from '@ember-data/request-utils/string';` instead to register a custom irregular rule for use with EmberData.
    package: "@ember-data/request-utils"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `warp-drive.ember-inflector`."
  - text: |-
      WarpDrive/EmberData no longer uses ember-inflector for uncountable rules.
      Please `import { uncountable } from '@ember-data/request-utils/string';` instead to register a custom uncountable rule for '${word}' for use with EmberData.
    package: "@ember-data/request-utils"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `warp-drive.ember-inflector`."
  - text: |-
      WarpDrive/EmberData no longer uses ember-inflector for uncountable rules.
      Please `import { uncountable } from '@ember-data/request-utils/string';` instead to register a custom uncountable rule for use with EmberData.
    package: "@ember-data/request-utils"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `warp-drive.ember-inflector`."
fixes:
  - kind: change-code
    steps: |
      Register the rules with WarpDrive:

      ```diff
      -import Inflector from "ember-inflector";
      -
      -Inflector.inflector.irregular("person", "people");
      -Inflector.inflector.uncountable("software");
      +import { irregular, uncountable } from "@warp-drive/utilities/string";
      +
      +irregular("person", "people");
      +uncountable("software");
      ```

      Other code that inflects words, such as a Mirage server, does not see these rules if it still uses ember-inflector. Import `pluralize` and `singularize` from `@warp-drive/utilities/string` there too.
reproductions:
  - packages:
      ember-data: "5.8.2"
      ember-inflector: "6.0.0"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-data@5.8.2 ember-inflector@6.0.0
    files:
      app/services/store.js: |
        export { default } from "ember-data/store";
      app/router.js: |
        import EmberRouter from "@embroider/router";
        import config from "my-app/config/environment";
        import Inflector from "ember-inflector";

        Inflector.inflector.plural(/folk$/i, "folks");
        Inflector.inflector.singular(/folks$/i, "folk");
        Inflector.inflector.irregular("foot", "feet");
        Inflector.inflector.uncountable("software");

        export default class Router extends EmberRouter {
          location = config.locationType;
          rootURL = config.rootURL;
        }

        Router.map(function () {});
    run: |
      sed -i '/compatWith/d' ember-cli-build.mjs
      pnpm start
    result: Open the page, and look at the browser console.
related:
  - warp-drive-string-utilities-commonjs
links:
  - title: Deprecation guide
    url: https://deprecations.emberjs.com/id/warp-drive.ember-inflector
---

ember-data used ember-inflector to turn a model name into a URL, such as `person` into `/people`. WarpDrive has its own rules. While this deprecation is active, it copies your ember-inflector rules and warns for each one. In WarpDrive 6 the copy is gone, and requests for these models would go to another URL.

An app that sets `compatWith` to `"5.8"` in `setConfig` has the copy turned off already, and sees no warning.
