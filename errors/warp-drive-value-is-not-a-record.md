---
title: "WarpDrive got an object that is not a record"
stage: runtime
messages:
  - text: "${value} is not a ReactiveResource or Model known to WarpDrive"
    package: "@warp-drive/core"
    versions: ">=5.8.0"
  - text: "${value} is not a record instantiated by @ember-data/store"
    package: "ember-data"
    versions: ">=3.13.0 <5.6.0"
fixes:
  - kind: change-code
    steps: |
      Pass the record itself to the store, to `recordIdentifierFor` or to a relationship. The name at the start of the message says what you passed:

      - `<(unknown):ember123>`: an `EmberObject` or a proxy around the record. Take `.content` of the proxy.
      - `[object Object]`: a plain object, often a mock in a test. Use `store.createRecord` or `store.push`.
  - kind: realign-dependencies
    when: "The value is a real record"
    packages:
      "@warp-drive/core": "~5.8.2"
      "@warp-drive/ember": "~5.8.2"
    steps: |
      Look for more than one version with `npm ls @warp-drive/core`, and install only one.
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@warp-drive/core": "5.8.2"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 @warp-drive/core@5.8.2
    files:
      app/templates/application.gjs: |
        import EmberObject from "@ember/object";
        import { recordIdentifierFor } from "@warp-drive/core";

        const identifier = () => recordIdentifierFor(EmberObject.create()).lid;

        <template>{{(identifier)}}</template>
    run: pnpm vite
    result: Open the page, and look at the browser console.
related:
  - warp-drive-multiple-copies
  - ember-data-model-created-directly
---

WarpDrive remembers each record that it made. Any other object is unknown to it, even if it has the same fields.
