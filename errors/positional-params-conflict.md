---
title: "A component got the same value twice, by position and by name"
stage: runtime
messages:
  - text: "You cannot specify both a positional param (at position ${value}) and the hash argument `${name}`."
    package: "ember-source"
    versions: ">=2.11.0 <3.1.0 || >=3.8.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot specify both a positional param (at position ${value}) and the hash argument `${name}`."
    package: "ember-source"
    versions: ">=3.1.0 <3.8.0"
    note: "A deprecation warning, with the id `ember-glimmer.positional-param-conflict`."
  - text: "You cannot specify positional parameters and the hash argument `${positionalParamsDefinition}`."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `<Input />` component does not take any positional arguments"
    package: "ember-source"
    versions: ">=3.10.0 <3.23.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The ${name} component does not take any positional arguments"
    package: "ember-source"
    versions: ">=3.23.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Pass each value once, by name.

      ```diff
      -{{user-card @user user=@admin}}
      +<UserCard @user={{@user}} />
      ```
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
        import Component from "@ember/component";

        class Greeting extends Component {
          static positionalParams = ["name"];
        }

        <template>{{Greeting "Ada" name="Grace"}}</template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`positionalParams` of a classic component gives names to values without one. Here a value with a name uses the same one.
