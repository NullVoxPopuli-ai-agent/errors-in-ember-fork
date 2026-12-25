---
title: "ember-auto-import can't find a package"
stage: build
messages:
  - text: '${name} tried to import "${name}" but the package was not resolvable from ${root}'
    package: "ember-auto-import"
    versions: ">=1.9.0 <2.2.0"
  - text: '${name} tried to import "${packageName}" in "${fromPath}" but the package was not resolvable from ${root}'
    package: "ember-auto-import"
    versions: ">=2.2.0"
  - text: 'You tried to import "${name}" from addon code, but "${name}" is a devDependency. You may need to move it into dependencies.'
    package: "ember-auto-import"
    versions: ">=0.2.0 <1.0.0"
  - text: '${name} tried to import "${name}" from addon code, but "${name}" is a devDependency. You may need to move it into dependencies.'
    package: "ember-auto-import"
    versions: ">=1.0.0 <2.2.0"
  - text: '${name} tried to import "${name}" in "${fromPath}" from addon code, but "${name}" is a devDependency. You may need to move it into dependencies.'
    package: "ember-auto-import"
    versions: ">=2.2.0"
  - text: "module not found ${specifier}"
    package: "ember-auto-import"
    versions: ">=2.13.0"
fixes:
  - kind: change-config
    steps: |
      Install the package in the project that has the import. In an addon, it belongs in `dependencies`, because apps do not install the `devDependencies` of an addon.

      ```sh
      pnpm add <package>
      ```
---

`ember-auto-import` looks a package up from the folder of the app or addon that imports it.
