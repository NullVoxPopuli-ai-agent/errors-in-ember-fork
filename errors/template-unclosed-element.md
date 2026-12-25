---
title: "An element in a template is not closed, or closed twice"
stage: build
messages:
  - text: "Unclosed element `${tag}` (on line ${line})."
    package: "ember-source"
    versions: ">=2.11.0 <3.25.0"
  - text: "Unclosed element `${tag}`"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Closing tag </${name}> without an open tag"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Closing tag </${name}> did not match last open tag <${tag}> (on line ${line})"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "<${name}> elements do not need end tags. You should remove it"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Invalid end tag: closing tag must not have attributes, in `${name}` (on line ${line})."
    package: "ember-source"
    versions: ">=2.11.0 <3.25.0"
  - text: "Invalid end tag: closing tag must not have attributes"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Invalid end tag: closing tag must not be self-closing"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "Invalid end tag: closing tag must not contain ${what}"
    package: "ember-source"
    versions: ">=7.5.0"
  - text: "Unclosed element: ${tag}"
    package: "ember-cli-htmlbars"
    versions: ">=0.1.0 <0.2.5"
  - text: "Closing tag ${tagName} did not match last open tag ${tag}"
    package: "ember-cli-htmlbars"
    versions: ">=0.1.0 <0.2.5"
  - text: "Closing tag `${name}` (on line ${line}) did not match last open tag `${tag}` (on line ${line2})."
    package: "ember-source"
    versions: ">=2.12.0 <3.25.0"
  - text: "Closing tag `${name}` (on line ${line}) without an open tag."
    package: "ember-source"
    versions: ">=2.12.0 <3.25.0"
  - text: "Invalid end tag `${name}` (on line ${line}) (void elements cannot have end tags)."
    package: "ember-source"
    versions: ">=2.12.0 <3.25.0"
fixes:
  - kind: change-code
    steps: |
      Go to the line in the message, and match each opening tag with a closing tag. Elements such as `<input>`, `<br>` and `<img>` have no closing tag.

      A tag can't open inside an `{{#if}}` and close outside it. Put the whole element inside, or change its attributes.

      ```diff
      -{{#if @wide}}<div class="wide">{{else}}<div>{{/if}}
      -  …
      -</div>
      +<div class={{if @wide "wide"}}>
      +  …
      +</div>
      ```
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
          <div>
            <p>Hello</p>
        </template>
    run: pnpm build
---

Glimmer needs well-formed templates, and it does not repair them the way that a browser does. A `<` in plain text also starts a tag, so write it as `&lt;`.
