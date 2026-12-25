---
title: "A custom component, modifier or helper manager is too old"
stage: runtime
messages:
  - text: "Versions of component manager capabilities prior to 3.13 have been deprecated. You must update to the 3.13 capabilities."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `manager-capabilities.components-3-4`."
  - text: "Versions of modifier manager capabilities prior to 3.22 have been deprecated. You must update to the 3.22 capabilities."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `manager-capabilities.modifiers-3-13`."
  - text: "Modifier manager capabilities now require you to pass a valid version when being generated. Valid versions include: 3.13"
    package: "ember-source"
    versions: ">=3.13.0 <3.19.0"
    note: "A deprecation warning, with the id `implicit-modifier-manager-capabilities`."
  - text: "Custom modifier managers must define their capabilities using the capabilities() helper function"
    package: "ember-source"
    versions: ">=3.13.0 <3.19.0"
    note: "A deprecation warning, with the id `implicit-modifier-manager-capabilities`."
  - text: "Custom modifier managers must define their capabilities using the capabilities() helper function"
    package: "ember-source"
    versions: ">=3.19.0 <3.23.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Custom component managers must have a `capabilities` property that is the result of calling the `capabilities('3.4' | '3.13')` (imported via `import { capabilities } from '@ember/component';`). Received: `${capabilities}` for: `${manager}`"
    package: "ember-source"
    versions: ">=3.23.0 <4.0.0"
  - text: "Custom component managers must have a `capabilities` property that is the result of calling the `capabilities('3.13')` (imported via `import { capabilities } from '@ember/component';`). Received: `${capabilities}` for: `${delegate}`"
    package: "ember-source"
    versions: ">=4.0.0"
  - text: "Custom modifier managers must have a `capabilities` property that is the result of calling the `capabilities('3.13' | '3.22')` (imported via `import { capabilities } from '@ember/modifier';`). Received: `${capabilities}` for: `${manager}`"
    package: "ember-source"
    versions: ">=3.23.0 <4.0.0"
  - text: "Custom modifier managers must have a `capabilities` property that is the result of calling the `capabilities('3.22')` (imported via `import { capabilities } from '@ember/modifier';`). Received: `${capabilities}` for: `${delegate}`"
    package: "ember-source"
    versions: ">=4.0.0"
  - text: "Custom helper managers must have a `capabilities` property that is the result of calling the `capabilities('3.23')` (imported via `import { capabilities } from '@ember/helper';`). Received: `${capabilities}` for: `${manager}`"
    package: "ember-source"
    versions: ">=3.23.0"
  - text: "Invalid component manager compatibility specified"
    package: "ember-source"
    versions: ">=3.4.0"
  - text: "Invalid modifier manager compatibility specified"
    package: "ember-source"
    versions: ">=3.13.0"
  - text: "Invalid helper manager compatibility specified"
    package: "ember-source"
    versions: ">=3.23.0"
  - text: 'Passing the name of the component manager to "setupComponentManager" is deprecated. Please pass a function that produces an instance of the manager.'
    package: "ember-source"
    versions: ">=3.8.0 <4.0.0"
    note: "A deprecation warning, with the id `deprecate-string-based-component-manager`."
fixes:
  - kind: upgrade-addon
    when: "The addon is ember-modifier"
    package: "ember-modifier"
    version: ">=4.0.0"
    steps: |
      Version 1 to 3 uses old capabilities. Code for version 3 also needs changes, which its migration guide lists.
  - kind: upgrade-addon
    when: "The addon is @glimmer/component"
    package: "@glimmer/component"
    version: ">=1.1.0"
  - kind: change-code
    when: "You wrote the manager"
    steps: |
      Pass a version that your Ember knows: `capabilities("3.13")` for components, `"3.22"` for modifiers and `"3.23"` for helpers.
reproductions:
  - title: "Invalid component manager compatibility specified"
    packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import { capabilities, setComponentManager } from "@ember/component";

        const Panel = setComponentManager(
          () => ({
            capabilities: capabilities("3.4"),
            createComponent: () => ({}),
            getContext: (panel) => panel,
          }),
          {}
        );

        <template><Panel /></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: "Versions of component manager capabilities prior to 3.13 have been deprecated. You must…"
    packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import { capabilities } from '@ember/component';

        export function initialize() {
          capabilities('3.4');
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: manager-capabilities-components-3-4"
    url: https://deprecations.emberjs.com/id/manager-capabilities-components-3-4
  - title: "Deprecation guide: manager-capabilities-modifiers-3-13"
    url: https://deprecations.emberjs.com/id/manager-capabilities-modifiers-3-13
---

An addon that makes its own kind of component or modifier tells Ember which version of the manager API it was written for. ember-source 4.0 dropped the oldest versions.
