---
title: "A template has attributes or handlers that are written as in JSX"
stage: runtime
messages:
  - text: |-
      ReferenceError: ${name} is not defined
          at ${element}.onclick
    package: "ember-source"
    note: "From the browser, when someone clicks. The build shows nothing. Reproduced with ember-source 7.5.0."
fixes:
  - kind: change-code
    steps: |
      | Instead of | Write |
      | --- | --- |
      | `<button onClick={save}>` | `<button {{on "click" save}}>` |
      | `<Card title={name} />` | `<Card @title={{name}} />` |
      | `<p className="a">` | `<p class="a">` |
      | `<p {...props}>` | `<p ...attributes>`, or each attribute by name |
      | `<p>{name}</p>` | `<p>{{name}}</p>` |
      | `{/* note */}` | `{{! note }}` |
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
          <button type="button" onclick="{save}">Save</button>
        </template>
    run: pnpm dev
    result: Open the page, click **Save**, and look at the browser console.
related:
  - template-tag-in-js-or-ts-file
  - template-javascript-syntax
---

One brace has no meaning in a template. `onClick={save}` sets the HTML attribute `onclick` to the text `{save}`, and the browser runs that text as JavaScript on a click. There, `save` is not a name from your file.

The other rows in the table give no error. The page shows the braces, or the attribute has the wrong value.
