---
title: "`@glimmer/component` 2 is too new for this ember-source"
stage: build
messages:
  - text: '"./-private/ember-component-manager" is not exported under the conditions ["require","module-sync","module","webpack","development","browser"] from package ${path}/node_modules/@glimmer/component'
    package: webpack
    note: "In a classic build, with ember-source 5.1.0 to 5.9.0. The line before it is `webpack returned errors to ember-auto-import`. Reproduced with ember-source 5.1.2, 5.2.0 and 5.3.0."
  - text: 'npm error peer @glimmer/component@"^1.1.2" from ember-source@${version}'
    package: npm
    note: "Part of an `ERESOLVE` error, with ember-source 4.8 to 5.0 and 5.10 to 6.0."
fixes:
  - kind: pin-dependency
    when: You can't upgrade Ember yet
    package: "@glimmer/component"
    version: "^1.1.2"
  - kind: realign-dependencies
    when: You can upgrade Ember
    packages:
      "@glimmer/component": "^2.2.1"
      ember-source: ">=6.1.0"
affects:
  - packages:
      "ember-source": "<6.1.0"
conflicts:
  - packages:
      "@glimmer/component": ">=2.0.0"
      ember-source: ">=5.1.0 <5.10.0"
    without: ["@embroider/vite"]
  - packages:
      "@glimmer/component": ">=2.0.0"
      ember-source: ">=4.8.0 <5.1.0 || >=5.10.0 <6.1.0"
    note: "The install stops at this unless you use `--legacy-peer-deps`."
reproductions:
  - title: The build fails
    packages:
      "@glimmer/component": "2.2.1"
      ember-source: "5.4.1"
      ember-cli: "5.12.0"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --lang en
      cd my-app
    run: |
      npm install --save-dev @glimmer/component@2.2.1 ember-source@5.4.1
      npx ember build --environment=development
  - title: The install fails
    packages:
      "@glimmer/component": "2.2.1"
      ember-source: "5.12.0"
      node: "24.12.0"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm --lang en
      cd my-app
    run: |
      npm pkg set devDependencies.@glimmer/component=2.2.1 devDependencies.ember-source=5.12.0
      npm install
related:
  - npm-eresolve-peer-dependency
  - getowner-setowner-missing-from-ember-owner
---

ember-source 5.1 to 5.9 also have `@glimmer/component` 1 as a dependency of their own. With version 2 in the app, both end up in the build, and the code of version 1 looks for its private files in version 2.

ember-source 6.1 was the first to accept version 2. On ember-source older than 4.10, version 2 stops at `@ember/owner` instead.
