---
title: "ember-auto-import can't handle a dynamic `import()`"
stage: build
messages:
  - text: "ember-auto-import only supports dynamic import() with a string literal argument."
    package: "ember-auto-import"
    versions: ">=1.2.0 <1.10.0"
  - text: "import() is only allowed to contain string literals or template string literals"
    package: "ember-auto-import"
    versions: ">=1.10.0"
  - text: 'ember-auto-import does not support dynamic relative imports. "${specifier}" is relative. To make this work, you need to upgrade to Embroider.'
    package: "ember-auto-import"
    versions: ">=1.10.0"
  - text: 'ember-auto-import does not support dynamic relative imports. "${leadingQuasi}" is relative. To make this work, you need to upgrade to Embroider. The attempted import of ''${cookedQuasis}'' is located in ${path}'
    package: "ember-auto-import"
    versions: ">=2.3.0 <2.4.3"
  - text: "ember-auto-import is unable to handle ${leadingQuasi}"
    package: "ember-auto-import"
    versions: ">=1.10.0 <2.3.0"
  - text: "ember-auto-import is unable to handle '${leadingQuasi}'. The attempted import of '${cookedQuasis}' is located in ${path}"
    package: "ember-auto-import"
    versions: ">=2.3.0"
  - text: "Dynamic imports must target unambiguous package names. ${leadingQuasi} is ambiguous"
    package: "ember-auto-import"
    versions: ">=1.10.0 <2.3.0"
  - text: "Dynamic imports must target unambiguous package names. '${leadingQuasi}' is ambiguous. The attempted import of '${cookedQuasis}' is located in ${path}"
    package: "ember-auto-import"
    versions: ">=2.3.0"
  - text: "You attempted to dynamically import a relative path in ${filename} but ember-auto-import was unable to locate the module-resolver plugin. Please file an issue https://github.com/embroider-build/ember-auto-import/issues/new"
    package: "ember-auto-import"
    versions: ">=2.7.0"
  - text: "@embroider/core only supports dynamic import() with a string literal argument."
    package: "@embroider/compat"
    versions: ">=0.0.2 <0.3.5"
fixes:
  - kind: change-code
    steps: |
      Begin the path with the name of the package, and keep the changing part at the end.

      ```diff
      -await import(`${lang}/messages`);
      +await import(`my-translations/${lang}.js`);
      ```
  - kind: change-config
    when: "You need to load files of your own app"
    steps: |
      Move to Vite. There, `import("./editor.js")` and `import.meta.glob` work for the app's files.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-auto-import: "2.13.2"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-auto-import=2.13.2
      npm install --legacy-peer-deps
    files:
      app/routes/index.js: |
        import Route from '@ember/routing/route';

        export default class IndexRoute extends Route {
          model() {
            const name = 'cart';

            return import(name);
          }
        }
    run: npx ember build --environment=development
---

In a classic build, `ember-auto-import` handles only npm packages. The app's own files go into one bundle, so it can't split them.
