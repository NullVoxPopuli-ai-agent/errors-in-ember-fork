---
title: "Module names have underscores"
stage: runtime
messages:
  - text: "Ambiguous module names: `${moduleName}` and `${underscoredModuleName}`"
    package: "ember-resolver"
    versions: ">=2.0.0 <3.0.0"
  - text: "Ambiguous module names: '${moduleName}' and '${underscoredModuleName}'"
    package: "ember-resolver"
    versions: ">=3.0.0"
  - text: 'Modules should not contain underscores. Attempted to lookup "${moduleName}" which was not found. Please rename "${partializedModuleName}" to "${moduleName}" instead.'
    package: "ember-resolver"
    versions: ">=2.0.0 <13.0.0"
    note: "A deprecation warning, with the id `ember-resolver.underscored-modules`."
  - text: 'Attempted to lookup "${fullName}" which was not found. In previous versions of ember-resolver, a bug would have caused the module at "${moduleName}" to be returned for this camel case helper name. This has been fixed. Use the dasherized name to resolve the module that would have been returned in previous versions.'
    package: "ember-resolver"
    versions: ">=2.1.1 <13.0.0"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      Rename the file with dashes, and delete the copy with underscores.

      ```sh
      git mv app/services/user_session.js app/services/user-session.js
      ```
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-resolver: "12.0.1"
    project: |
      npx ember-cli@5.12.0 new repro --skip-git --skip-npm
      cd repro
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-resolver=12.0.1
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        {{this.cart}}
      app/services/shopping-cart.js: |
        import Service from '@ember/service';

        export default class ShoppingCartService extends Service {}
      app/services/shopping_cart.js: |
        import Service from '@ember/service';

        export default class ShoppingCartService extends Service {}
      app/controllers/application.js: |
        import Controller from '@ember/controller';
        import { service } from '@ember/service';

        export default class ApplicationController extends Controller {
          @service shoppingCart;

          get cart() {
            return this.shoppingCart;
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

Ember writes names with dashes. The resolver used to look for underscores too, and version 13 stopped that.

The first two messages appear only when the name of the app has no dash. For an app named `my-app`, the resolver does not find the file with underscores.
