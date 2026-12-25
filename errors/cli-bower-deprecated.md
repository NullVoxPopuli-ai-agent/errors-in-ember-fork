---
title: "Bower support was removed"
stage: build
messages:
  - text: "Building Bower packages has been deprecated. You have Bower packages in `bower_components`."
    package: "ember-cli"
    versions: ">=4.3.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-cli.building-bower-packages`."
  - text: |-
      (Blueprint: `${name}`) `addBowerPackageToProject` has been deprecated.
      If the package is also available on the npm registry, please use `addPackageToProject` instead.
      If not, please install the Bower package manually by running:
      `bower install ${localPackageName} --save`
    package: "ember-cli"
    versions: ">=4.3.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-cli.blueprint.add-bower-package-to-project`."
  - text: |-
      (Blueprint: `${name}`) `addBowerPackagesToProject` has been deprecated.
      If the packages are also available on the npm registry, please use `addPackagesToProject` instead.
      If not, please install the Bower packages manually by running:
      `bower install ${packageNames} --save`
    package: "ember-cli"
    versions: ">=4.3.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-cli.blueprint.add-bower-packages-to-project`."
  - text: |-
      `bowerDirectory` has been deprecated.
      If you still need access to the project's Bower directory, you will have to manually resolve the project's `.bowerrc` file, and read the `directory` property instead.
    package: "ember-cli"
    versions: ">=4.3.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-cli.project.bower-directory`."
  - text: |-
      `bowerDependencies` has been deprecated.
      If you still need access to the project's Bower dependencies, you will have to manually resolve the project's `bower.json` file instead.
    package: "ember-cli"
    versions: ">=4.3.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-cli.project.bower-dependencies`."
  - text: |-
      passing ${localPackageName} directly to `addBowerPackageToProject` will soon be unsupported.
      You may want to replace this with `addBowerPackageToProject('${lpn}', '${tar}')`
    package: "ember-cli"
    versions: ">=2.3.0 <3.0.0"
    note: "A deprecation warning."
  - text: "passing ${localPackageName} directly to `addBowerPackageToProject` will soon be unsupported"
    package: "ember-cli"
    versions: ">=2.3.0 <3.0.0"
    note: "A deprecation warning."
  - text: |-
      Bower could not be installed due to a bug in your npm installation.
      Please update your npm version by running: npm install -g npm
    package: "ember-cli"
    versions: ">=2.12.3 <5.0.0"
  - text: "[ember-cli-version-checker] Bower is no longer supported"
    package: "ember-cli-version-checker"
    versions: ">=5.0.0"
  - text: "[ember-cli-version-checker] 'checker.forEmber' has been removed, please use 'checker.for(`ember-source`)'"
    package: "ember-cli-version-checker"
    versions: ">=5.0.0"
fixes:
  - kind: change-config
    steps: |
      Install the same libraries from npm, remove `bower.json`, `.bowerrc` and `bower_components`, and change `app.import("bower_components/…")` to an `import`.
  - kind: change-config
    when: "An addon uses Bower"
    steps: |
      Such an addon is from before 2017. If it has no newer version, replace it.
reproductions:
  - packages:
      ember-source: "4.12.4"
      ember-cli: "4.12.3"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.ember-cli=4.12.3
      npm install --legacy-peer-deps
    files:
      bower_components/cart/cart.js: |
        // cart
    run: npx ember build --environment=development
links:
  - title: "Deprecation guide: ember-cli-building-bower-packages"
    url: https://deprecations.emberjs.com/id/ember-cli-building-bower-packages
  - title: "Deprecation guide: ember-cli-blueprint-add-bower-package-to-project"
    url: https://deprecations.emberjs.com/id/ember-cli-blueprint-add-bower-package-to-project
  - title: "Deprecation guide: ember-cli-blueprint-add-bower-packages-to-project"
    url: https://deprecations.emberjs.com/id/ember-cli-blueprint-add-bower-packages-to-project
  - title: "Deprecation guide: ember-cli-project-bower-directory"
    url: https://deprecations.emberjs.com/id/ember-cli-project-bower-directory
  - title: "Deprecation guide: ember-cli-project-bower-dependencies"
    url: https://deprecations.emberjs.com/id/ember-cli-project-bower-dependencies
---

Ember used Bower before npm. ember-cli 5 removed what was left of it.
