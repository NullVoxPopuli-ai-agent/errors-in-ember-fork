---
title: "A component name in a template is not valid"
stage: build
messages:
  - text: 'You tried to invoke a component named <${tagname} /> in "${moduleName}", but that is not a valid name for a component. Did you mean to use the "::" syntax for nested components?'
    package: "ember-source"
    versions: ">=3.25.0 <5.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'You tried to invoke a component named <${tagname} /> in "[NO MODULE]", but that is not a valid name for a component. Did you mean to use the "::" syntax for nested components?'
    package: "ember-source"
    versions: ">=3.28.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'In ${tag}, ${modifier} is not a valid modifier: "${original}" on line ${line}.'
    package: "ember-source"
    versions: ">=2.15.0 <3.6.0"
  - text: 'In <${elementName} ... {{${path}}} ..., {{${path}}} is not a valid modifier: "${original}" on line ${line}.'
    package: "ember-source"
    versions: ">=3.6.0 <3.8.3 || >=3.9.0 <3.10.0"
  - text: 'In ${modifier} ..., {{${path}}} is not a valid modifier: "${original}" on line ${line}.'
    package: "ember-source"
    versions: ">=3.8.3 <3.9.0 || >=3.10.0 <3.25.0"
  - text: "In <${elementName} ... ${modifier} ..., {{${path}}} is not a valid modifier"
    package: "ember-source"
    versions: ">=3.25.0 <5.10.0"
  - text: "In <${elementName} ... {{${path}}} ..., {{${path}}} is not a valid modifier"
    package: "ember-source"
    versions: ">=5.10.0"
  - text: "`${original}` is not a valid name for a ${context} on line ${line}."
    package: "ember-source"
    versions: ">=2.13.0 <3.25.0"
  - text: "`${callee}` is not a valid name for a modifier"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
fixes:
  - kind: change-code
    steps: |
      Use `::` for a component in a folder.

      ```diff
      -<Ui/Button />
      -<Ui.Button />
      +<Ui::Button />
      ```

      `<Ui.Button />` only works when `Ui` is a block param or an import.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        <template><div {{"show"}}></div></template>
    run: pnpm build
---

Angle bracket names follow the file path, with a capital letter for each part.
