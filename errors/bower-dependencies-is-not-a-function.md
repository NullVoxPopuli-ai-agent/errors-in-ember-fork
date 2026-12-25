---
title: "ember-source 3.28 is too old for ember-cli 5 and newer"
stage: build
messages:
  - text: "this.project.bowerDependencies is not a function"
    package: ember-source
    note: "Reproduced with ember-source 3.28.12 and ember-cli 5.12.0 and 7.5.0."
fixes:
  - kind: realign-dependencies
    packages:
      "ember-cli": "~4.12.0"
    when: The app has to stay on ember-source 3.28
  - kind: change-code
    when: The app can move
    steps: |
      Upgrade ember-source one LTS at a time, before ember-cli. ember-upgrade does this for you.
reproductions:
  - packages:
      ember-source: "3.28.12"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@3.28.12 @embroider/vite@1.8.6 vite@8.4.6
    run: pnpm vite build
---

ember-source 3.28 asks ember-cli about Bower packages. ember-cli 5 removed its Bower support.
