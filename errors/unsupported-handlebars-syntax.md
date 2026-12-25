---
title: "A template uses Handlebars syntax that Ember does not support"
stage: build
messages:
  - text: 'Handlebars partials are not supported: "{{> ${original}" at L${line}:C${column}'
    package: "ember-source"
    versions: ">=2.13.0 <2.15.0"
  - text: 'Handlebars partials are not supported: "${name}" at L${line}:C${column}'
    package: "ember-source"
    versions: ">=2.15.0 <3.25.0"
  - text: "Handlebars partials are not supported"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: 'Handlebars partial blocks are not supported: "{{#> ${original}" at L${line}:C${column}'
    package: "ember-source"
    versions: ">=2.13.0 <2.15.0"
  - text: 'Handlebars partial blocks are not supported: "${name}" at L${line}:C${column}'
    package: "ember-source"
    versions: ">=2.15.0 <3.25.0"
  - text: "Handlebars partial blocks are not supported"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: 'Handlebars decorators are not supported: "{{* ${original}" at L${line}:C${column}'
    package: "ember-source"
    versions: ">=2.13.0 <2.15.0"
  - text: 'Handlebars decorators are not supported: "${path}" at L${line}:C${column}'
    package: "ember-source"
    versions: ">=2.15.0 <3.25.0"
  - text: "Handlebars decorators are not supported"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: 'Handlebars decorator blocks are not supported: "{{#* ${original}" at L${line}:C${column}'
    package: "ember-source"
    versions: ">=2.13.0 <2.15.0"
  - text: 'Handlebars decorator blocks are not supported: "${path}" at L${line}:C${column}'
    package: "ember-source"
    versions: ">=2.15.0 <3.25.0"
  - text: "Handlebars decorator blocks are not supported"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: 'Using "./" is not supported in Glimmer and unnecessary: "${original}" on line ${line}.'
    package: "ember-source"
    versions: ">=2.11.0 <3.25.0"
  - text: 'Using "./" is not supported in Glimmer and unnecessary'
    package: "ember-source"
    versions: ">=3.25.0"
  - text: 'Changing context using "../" is not supported in Glimmer: "${original}" on line ${line}.'
    package: "ember-source"
    versions: ">=2.11.0 <3.25.0"
  - text: 'Changing context using "../" is not supported in Glimmer'
    package: "ember-source"
    versions: ">=3.25.0"
  - text: 'Mixing ''.'' and ''/'' in paths is not supported in Glimmer; use only ''.'' to separate property paths: "${original}" on line ${line}.'
    package: "ember-source"
    versions: ">=2.11.0 <3.25.0"
  - text: "Mixing '.' and '/' in paths is not supported in Glimmer; use only '.' to separate property paths"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "'.' is not a supported path in Glimmer; check for a path with a trailing '.' at ${locationInfo}."
    package: "ember-source"
    versions: ">=3.4.8 <3.6.0"
  - text: "'.' is not a supported path in Glimmer; check for a path with a trailing '.' at L${line}:C${column}."
    package: "ember-source"
    versions: ">=3.6.0 <3.25.0"
  - text: "'.' is not a supported path in Glimmer; check for a path with a trailing '.'"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Inverse sections (`{{^foo}}...{{/foo}}`) are not supported. Use `{{#unless foo}}...{{/unless}}` instead"
    package: "ember-source"
    versions: ">=7.5.0"
  - text: "Hash literals are not supported. Use named arguments (`{{helper foo=bar}}`) or the `hash` helper (`(hash foo=bar)`) instead"
    package: "ember-source"
    versions: ">=7.5.0"
  - text: 'A path cannot start with a sub-expression. Use the `get` helper (`(get (foo) "bar")`) instead'
    package: "ember-source"
    versions: ">=7.5.0"
fixes:
  - kind: change-code
    steps: |
      | Handlebars | Ember |
      | --- | --- |
      | `{{> card}}` | `<Card />` |
      | `{{../name}}` | `{{this.name}}`, or a block param |
      | `{{.}}` | the block param: `{{#each @items as \|item\|}}{{item}}` |
      | `{{^if}}…{{/if}}` | `{{#unless}}…{{/unless}}` |
      | `{{user/name}}` | `{{this.user.name}}` |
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
        <template>{{../name}}</template>
    run: pnpm build
---

Glimmer templates look like Handlebars, but `this` never changes inside a block. The Handlebars features that depend on that do not exist.
