---
title: "`getWithDefault`, `tryInvoke` and other old utilities were removed"
stage: runtime
messages:
  - text: "Using getWithDefault has been deprecated. Instead, consider using Ember get and explicitly checking for undefined."
    package: "ember-source"
    versions: ">=3.21.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-metal.get-with-default`."
  - text: "Use of tryInvoke is deprecated. Instead, consider using JavaScript's optional chaining."
    package: "ember-source"
    versions: ">=3.24.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-utils.try-invoke`."
  - text: "Use ember-copy addon instead of copy method and Copyable mixin."
    package: "ember-source"
    versions: ">=3.3.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-runtime.deprecate-copy-copyable`."
  - text: "You attempted to alias '${methodName}, but aliasMethod has been deprecated. Consider extracting the method into a shared utility function."
    package: "ember-source"
    versions: ">=3.9.0 <4.0.0"
    note: "A deprecation warning, with the id `object.alias-method`."
  - text: "loc is deprecated, please use a dedicated localization solution like ember-intl. More alternatives listed at https://emberobserver.com/categories/internationalization."
    package: "ember-source"
    versions: ">=3.24.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-string.loc`."
  - text: "loc is deprecated, use an internationalization or localization addon instead."
    package: "@ember/string"
    versions: ">=1.0.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-string-loc`."
fixes:
  - kind: change-code
    steps: |
      JavaScript has these now.

      ```diff
      -getWithDefault(user, "name", "Unknown");
      +user.name === undefined ? "Unknown" : user.name;

      -tryInvoke(this.args, "onSave", [record]);
      +this.args.onSave?.(record);

      -copy(options, true);
      +structuredClone(options);
      ```

      `copy` also lives on in the `ember-copy` addon. For `loc`, use `ember-intl`.
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import { getWithDefault } from '@ember/object';

        export function initialize() {
          getWithDefault({}, 'name', 'Ada');
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-metal-get-with-default"
    url: https://deprecations.emberjs.com/id/ember-metal-get-with-default
  - title: "Deprecation guide: ember-utils-try-invoke"
    url: https://deprecations.emberjs.com/id/ember-utils-try-invoke
  - title: "Deprecation guide: ember-runtime-deprecate-copy-copyable"
    url: https://deprecations.emberjs.com/id/ember-runtime-deprecate-copy-copyable
  - title: "Deprecation guide: object-alias-method"
    url: https://deprecations.emberjs.com/id/object-alias-method
  - title: "Deprecation guide: ember-string-loc"
    url: https://deprecations.emberjs.com/id/ember-string-loc
---

These helpers filled gaps in old JavaScript. ember-source 3.21 to 3.24 deprecated them, and 4.0 removed them.
