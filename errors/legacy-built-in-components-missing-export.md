---
title: "`@ember/legacy-built-in-components` uses exports that ember-source removed"
stage: build
messages:
  - text: '[MISSING_EXPORT] "SEND_ACTION" is not exported by "${path}/@ember/deprecated-features/index.js".'
    package: "@ember/legacy-built-in-components"
    versions: ">=0.3.0 <0.5.0"
  - text: '[MISSING_EXPORT] "context" is not exported by "${path}/@ember/legacy-built-in-components/components/_internals.js".'
    package: "@ember/legacy-built-in-components"
    versions: "<0.5.0"
fixes:
  - kind: upgrade-addon
    package: "@ember/legacy-built-in-components"
    version: "^0.5.0"
  - kind: migrate-off-addon
    when: "You go on to ember-source 7"
    package: "@ember/legacy-built-in-components"
    steps: |
      Use the `<Input>`, `<Textarea>` and `<LinkTo>` components, or your own component around an `<input>`. The addon does not build with ember-source 7.
affects:
  - packages:
      "@ember/legacy-built-in-components": "<0.5.0"
reproductions:
  - packages:
      ember-source: "6.12.1"
      "@ember/legacy-built-in-components": "0.4.2"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@6.12.1 @ember/legacy-built-in-components@0.4.2
    files:
      app/components/name-field.js: |
        export { TextField as default } from "@ember/legacy-built-in-components";
      app/templates/application.gjs: |
        import NameField from "../components/name-field";

        <template><NameField /></template>
    run: pnpm build
related:
  - built-in-components-removed
---

The classic build did not check these imports, so the same version worked there. Vite stops at them.
