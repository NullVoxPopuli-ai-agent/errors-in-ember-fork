---
title: "A package imports something that it does not list as a dependency"
stage: build
messages:
  - text: "${name} is trying to import from ${packageName} but that is not one of its explicit dependencies"
    package: "@embroider/core"
    versions: ">=0.3.5"
  - text: "${addonName} imports ${name} but does not directly depend on it."
    package: "@embroider/core"
    versions: ">=0.0.12 <0.3.5"
  - text: "your app imports ${name} but does not directly depend on it."
    package: "@embroider/core"
    versions: ">=0.0.12 <0.3.5"
  - text: |-
      A module tried to resolve "${specifier}" and didn't find it (${label}).

       - Maybe a dependency declaration is missing?
       - Remember that v1 addons can only import non-Ember-addon NPM dependencies if they include ember-auto-import in their dependencies.
       - If this dependency is available in the AMD loader (because someone manually called "define()" for it), you can configure a shim like:

        amdCompatibility: {
          es: [
            ["${specifier}", ["default", "yourNamedExportsGoHere"]],
          ]
        }
    package: "@embroider/core"
    versions: ">=3.2.0 <4.0.0"
  - text: "${name} is trying to import the app's ${packageName} package, but it seems to be missing"
    package: "@embroider/core"
    versions: ">=0.50.0 <4.0.0"
  - text: '${name} is trying to import the emberVirtualPeerDep "${packageName}", but it seems to be missing'
    package: "@embroider/core"
    versions: ">=4.0.0"
  - text: "${name} is trying to import ${packageName} from within its app tree. This is unsafe, because ${name} can't control which dependencies are resolvable from the app"
    package: "@embroider/core"
    versions: ">=0.31.0 <3.0.0"
fixes:
  - kind: change-config
    when: "Your app has the import"
    steps: |
      Add the package to your app.

      ```sh
      pnpm add --save-dev <package>
      ```
  - kind: change-config
    when: "An addon has the import"
    url: "https://pnpm.io/settings#packageextensions"
    steps: |
      Upgrade the addon first. If the newest version has the same mistake, add the dependency for it:

      ```yaml
      # pnpm-workspace.yaml
      packageExtensions:
        the-addon:
          dependencies:
            the-package: "^1.0.0"
      ```

      pnpm 9 and older read `pnpm.packageExtensions` in `package.json`. yarn has `packageExtensions` in `.yarnrc.yml`. npm has no such setting, so patch the addon with `patch-package`.

      If the message says `emberVirtualPeerDep`, this does not help. Install the package in your app instead.
related:
  - ember-string-virtual-peer-dep-missing
---

In a classic build, any addon could import from any other. Embroider and Vite follow the rules of npm: a package can only import what its own `package.json` lists.
