---
title: "The template tag codemod can't convert a component"
stage: build
messages:
  - text: "found both hbs and gjs/gts for ${component}, having both is not well-defined."
    package: "@embroider/template-tag-codemod"
    versions: ">=0.1.0"
  - text: |-
      must use package.json exports for self-resolvability. Plase add this to package.json:

       "exports": {
          "./tests/*": "./tests/*",
          "./*": "./app/*"
        },
    package: "@embroider/template-tag-codemod"
    versions: ">=0.1.0 <1.0.0"
  - text: "while processing ${component}, found several files when we expected one: ${jsExtensions}"
    package: "@embroider/template-tag-codemod"
    versions: ">=0.1.0"
  - text: "Run template-tag-codemod inside a Ember app."
    package: "@embroider/template-tag-codemod"
    versions: ">=0.1.0"
  - text: "Unable to resolve ${module} from ${filename}"
    package: "@embroider/template-tag-codemod"
    versions: ">=0.1.0"
  - text: "Found no publicly accessible name for ${targetFile} in package ${name}"
    package: "@embroider/template-tag-codemod"
    versions: ">=0.1.0"
  - text: "found no export default in ${jsPath}"
    package: "@embroider/template-tag-codemod"
    versions: ">=0.1.0 <1.0.0"
fixes:
  - kind: change-code
    steps: |
      | Message | What to do |
      | --- | --- |
      | both hbs and gjs/gts | Delete the `.hbs` file that is left over |
      | several files | Keep one of the `.js` and `.ts` files |
      | no export default | Export the component class by default |
      | exports for self-resolvability | Add `"exports": { "./tests/*": "./tests/*", "./*": "./app/*" }` to `package.json` |
      | Unable to resolve | Install the package, or fix the name in the template |

      Make sure that the app builds before you run the codemod, and commit first.
reproductions:
  - packages:
      ember-cli: "7.5.0"
      ember-source: "7.5.0"
      "@embroider/template-tag-codemod": "1.4.3"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
    files:
      app/components/panel.hbs: |
        Panel
      app/components/panel.gjs: |
        <template>Panel</template>
    run: |
      pnpm build
      pnpm dlx @embroider/template-tag-codemod@1.4.3 --reusePrebuild --renderTests false --routeTemplates false --components "app/components/**/*.{js,ts,hbs}"
---

The codemod builds the app to find out what each name in a template stands for. Anything that is unclear there stops it.
