---
title: "A file still has merge conflict markers"
stage: build
messages:
  - text: "Closing tag </${name}> did not match last open tag <<<<<<<> (on line ${line})"
    package: "ember-source"
    versions: ">=3.25.0"
    note: "In a template."
  - text: "Merge conflict marker encountered."
    package: "rollup"
    note: "Seen in 4.71.1."
  - text: "Unexpected token (1:0)"
    package: "@babel/parser"
    versions: ">=7.0.0"
    note: "When the markers are at the top of a JavaScript file."
fixes:
  - kind: change-code
    steps: |
      Find the files, and choose one side of each conflict.

      ```sh
      git diff --check
      ```

      This lists each marker that is not committed yet, and also whitespace errors. For files that are committed, use `git grep -nE "^(<{7}|={7}|>{7})"`.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        <template>
          <<<<<<< HEAD
          <p>Hello</p>
        =======
          <p>Hi</p>
        >>>>>>> main
        </template>
    run: pnpm build
---

The template parser reads `<<<<<<<` as the start of a tag, so the message is about a tag that you did not write.
