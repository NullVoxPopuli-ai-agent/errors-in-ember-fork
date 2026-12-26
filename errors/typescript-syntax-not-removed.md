---
title: "Babel does not remove the types from `.ts` and `.gts` files"
stage: build
messages:
  - text: '${path}: Unexpected token, expected "{" (${line}:${column})'
    package: "@babel/core"
    note: "At the `<` in `extends Component<Signature>`."
  - text: '${path}: Unexpected token, expected "from" (${line}:${column})'
    package: "@babel/core"
    note: "At `import type`."
  - text: "Type arguments can only be used in TypeScript files."
    package: "vite"
    versions: ">=8.0.0"
    note: "Babel read the types and left them in the output."
fixes:
  - kind: change-config
    when: "The app has TypeScript files"
    steps: |
      Install `@babel/plugin-transform-typescript` with the same major version as `@babel/core`, and put it first in the Babel config:
      ```js
      // babel.config.mjs
      plugins: [
        [
          "@babel/plugin-transform-typescript",
          { allExtensions: true, onlyRemoveTypeImports: true, allowDeclareFields: true },
        ],
        // the other plugins
      ],
      ```

      With Babel 8, leave out `allExtensions` and `allowDeclareFields`.
  - kind: change-code
    when: "The app is a JavaScript app"
    steps: |
      Rename the file to `.js` or `.gjs`, and remove the types from it.
reproductions:
  - title: "A `.gts` component in a JavaScript app"
    packages:
      ember-source: "7.5.0"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 vite@8.4.6
    files:
      app/components/hello.gts: |
        import Component from "@glimmer/component";

        export default class Hello extends Component<{ Args: { name: string } }> {
          <template>Hello {{@name}}</template>
        }
      app/templates/application.gjs: |
        import Hello from "../components/hello";

        <template><Hello @name="Zoey" /></template>
    run: pnpm build
  - title: "A plugin that reads types but does not remove them"
    packages:
      ember-source: "7.5.0"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 vite@8.4.6 @babel/plugin-syntax-typescript@7
      sed -i 's|  plugins: \[|  plugins: ["@babel/plugin-syntax-typescript",|' babel.config.mjs
    files:
      app/components/hello.gts: |
        import Component from "@glimmer/component";

        export default class Hello extends Component<Signature> {
          <template>Hello</template>
        }
      app/templates/application.gjs: |
        import Hello from "../components/hello";

        <template><Hello /></template>
    run: pnpm build
related:
  - template-tag-in-js-or-ts-file
---

A JavaScript app from the blueprint has no TypeScript plugin in its Babel config. The first `.ts` or `.gts` file then stops the build. The file can also come from an addon that you copied into the app.
