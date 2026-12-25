---
title: "An import of your own app has `app/` in its path"
stage: build
messages:
  - text: '[vite]: Rolldown failed to resolve import "${app}/app/${path}" from "${file}".'
    package: vite
    versions: ">=8.0.0"
fixes:
  - kind: change-code
    steps: |
      Leave `app/` out. The name of the app already stands for that folder:

      ```diff
      -import Hello from "my-app/app/components/hello.gjs";
      +import Hello from "my-app/components/hello.gjs";
      ```

      If your `package.json` has `imports`, `#app/components/hello.gjs` works as well.
  - kind: upgrade-addon
    when: ember.nvp changed the import
    package: ember.nvp
    version: ">=2.5.5"
    steps: |
      Start again from the commit before the migration. Older versions added `app/` to an import in a test that already named a file with its extension. Newer ones write `#app/` imports.
reproductions:
  - packages:
      vite: "8.4.6"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 vite@8.4.6
    files:
      app/components/hello.gjs: |
        <template>Hello</template>
      app/templates/application.gjs: |
        import Hello from "my-app/app/components/hello.gjs";

        <template><Hello /></template>
    run: pnpm build
related:
  - vite-cannot-resolve-require
---

In an Ember app, `my-app/components/hello` means the file `app/components/hello`. With `app/` in the import, the build looks for `app/app/components/hello`, which does not exist.
