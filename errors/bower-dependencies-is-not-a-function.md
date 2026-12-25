---
title: "ember-source 3.28 is too old for ember-cli 5 and newer"
stage: build
messages:
  - text: "this.project.bowerDependencies is not a function"
    package: ember-source
    versions: "<4.0.0"
    note: "Reproduced with ember-source 3.28.12 and every ember-cli minor from 5.0 to 7.5. ember-cli 4.3 to 4.12 only print a deprecation warning."
fixes:
  - kind: realign-dependencies
    packages:
      "ember-cli": "~4.12.3"
    when: The app has to stay on ember-source 3.28
    steps: |
      This is the newest ember-cli that works with ember-source 3.28. Nothing else in a new ember-cli 3.28 app has to change for it.
  - kind: change-code
    when: The app can move
    steps: |
      Upgrade ember-source one LTS at a time, before ember-cli. ember-upgrade does this for you.

      ember-source 4.0 is enough for ember-cli 5.0, if the app has `ember-auto-import` 2. After that you can move ember-cli on its own: a new ember-cli 4.12 app builds and passes its tests with ember-cli 7.5.
conflicts:
  - packages:
      ember-cli: ">=5.0.0"
      ember-source: "<4.0.0"
reproductions:
  - title: In a classic app
    packages:
      ember-source: "3.28.12"
      ember-cli: "5.0.0"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm install --save-dev ember-cli@5.0.0 ember-source@3.28.12
    run: npx ember build
  - title: In a Vite app
    packages:
      ember-source: "3.28.12"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@3.28.12 @embroider/vite@1.8.6 vite@8.4.6
    run: pnpm vite build
related:
  - v2-addon-needs-auto-import
  - cli-bower-deprecated
  - ember-cli-build-promise-not-a-broccoli-node
---

ember-source 3.28 asks ember-cli about Bower packages. ember-cli 5 removed its Bower support.
