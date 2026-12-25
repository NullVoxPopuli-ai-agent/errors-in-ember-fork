---
title: "ember-scoped-css and ember-scoped-css-compat don't fit together"
stage: build
messages:
  - text: 'Package subpath ''./template-plugin'' is not defined by "exports" in ${path}/ember-scoped-css/package.json'
    package: "node"
    note: "With ember-scoped-css-compat 10 and ember-scoped-css 0.18 or older."
fixes:
  - kind: realign-dependencies
    packages:
      ember-scoped-css: "0.24.3"
      ember-scoped-css-compat: "^10.2.3"
    steps: |
      Upgrade both together. These two worked in classic apps with ember-source 4.0 to 6.11. ember-source 7 also needs `ember-cli-htmlbars` 7 as an override.
  - kind: pin-dependency
    when: "The app stays on ember-scoped-css 0.18 or older, and the styles don't apply"
    package: "babel-plugin-ember-template-compilation"
    version: "2.2.1"
    steps: |
      ember-scoped-css 0.18 and older can only change the class names with this version or an older one.
affects:
  - packages:
      ember-scoped-css: "<1.0.0"
      ember-scoped-css-compat: "*"
conflicts:
  - packages:
      ember-scoped-css: "<0.19.0"
      ember-scoped-css-compat: ">=10.0.0"
  - packages:
      ember-scoped-css: ">=0.19.0 <1.0.0"
      ember-scoped-css-compat: "<10.0.0"
    note: "The build passes, but the styles do not apply."
  - packages:
      ember-scoped-css: "<0.19.0"
      babel-plugin-ember-template-compilation: ">=2.2.5"
    note: "The build passes, but the styles do not apply."
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-scoped-css: "0.18.0"
      ember-scoped-css-compat: "10.2.3"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-scoped-css@0.18.0 ember-scoped-css-compat@10.2.3
    run: npx ember build
related:
  - scoped-css-without-classic-build
  - template-compiler-of-undefined
links:
  - title: "ember-scoped-css: which versions fit together"
    url: https://github.com/auditboard/ember-scoped-css#compatibility
---

ember-scoped-css-compat 10 uses a file that ember-scoped-css has since 0.19.0. Its peer dependency allows 0.18.0 too, so npm and pnpm do not warn.

Other combinations build without any error, but the styles do not apply. The CSS file has the new class names, such as `hi_ee17a98c8`, and the templates still have `hi`:

- ember-scoped-css-compat 9 or older with ember-scoped-css 0.19 or newer
- ember-scoped-css 0.18 or older with babel-plugin-ember-template-compilation 2.2.5 or newer, which a new install of ember-cli-htmlbars 6 brings in
