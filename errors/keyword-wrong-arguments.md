---
title: "A built-in helper or block got the wrong arguments"
stage: build
messages:
  - text: "{{#if}} cannot receive named parameters, received ${entries}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "{{#if}} can only receive one positional parameter in block form, the conditional value. Received ${count} parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "{{#if}} requires a condition as its first positional parameter, did not receive any parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "{{#each}} can only receive the 'key' named parameter, received ${entries}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "{{#each}} can only receive one positional parameter, the collection being iterated. Received ${count} parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "{{#each}} requires an iterable value to be passed as its first positional parameter, did not receive any parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "{{#each-in}} requires an object to be passed as its first positional parameter, did not receive any parameters"
    package: "ember-source"
    versions: ">=7.5.0"
  - text: "{{#let}} cannot receive named parameters, received ${entries}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "{{#let}} requires at least one value as its first positional parameter, did not receive any parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "{{#let}} cannot receive an {{else}} block"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Cannot pass `guid` to `{{#in-element}}` on line ${line}."
    package: "ember-source"
    versions: ">=3.19.0 <3.25.0"
  - text: "Cannot pass `guid` to `{{#in-element}}`"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "{{#in-element}} requires a target element as its first positional parameter"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "When used inline, (${type}) requires at least two parameters 1. the condition that determines the state of the (${type}), and 2. the value to return if the condition is false. Did not receive any parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "When used inline, (${type}) requires at least two parameters 1. the condition that determines the state of the (${type}), and 2. the value to return if the condition is true. Did not receive any parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "When used inline, (${type}) requires at least two parameters 1. the condition that determines the state of the (${type}), and 2. the value to return if the condition is false. Received only one parameter, the condition"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "When used inline, (${type}) requires at least two parameters 1. the condition that determines the state of the (${type}), and 2. the value to return if the condition is true. Received only one parameter, the condition"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "When used inline, (${type}) can receive a maximum of three positional parameters 1. the condition that determines the state of the (${type}), 2. the value to return if the condition is false, and 3. the value to return if the condition is true. Received ${value} parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "When used inline, (${type}) can receive a maximum of three positional parameters 1. the condition that determines the state of the (${type}), 2. the value to return if the condition is false, and 3. the value to return if the condition is false. Received ${value} parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "When used inline, (${type}) can receive a maximum of three positional parameters 1. the condition that determines the state of the (${type}), 2. the value to return if the condition is true, and 3. the value to return if the condition is true. Received ${value} parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "When used inline, (${type}) can receive a maximum of three positional parameters 1. the condition that determines the state of the (${type}), 2. the value to return if the condition is true, and 3. the value to return if the condition is false. Received ${value} parameters"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "${type} only takes a single positional argument (on line ${line})"
    package: "ember-source"
    versions: ">=2.11.0 <3.25.0"
  - text: "(${type}) only takes a single positional argument"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "(log) does not take any named arguments"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "you can only yield to a literal string value"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "yield only takes a single named argument: 'to'"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "The `${keyword}` keyword was used incorrectly. It was used as `${asString}`, but it cannot be used with additional path segments."
    package: "ember-source"
    versions: ">=3.25.0"
  - text: |-
      The `${name}` keyword was used incorrectly. It was used as ${usedType}, but its valid usages are:

      ${name}
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "#if requires a single argument. ${location}"
    package: "ember-source"
    versions: ">=3.1.0 <3.25.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The inline form of the 'if' helper expects two or three arguments. ${location}"
    package: "ember-source"
    versions: ">=3.1.0 <3.25.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "you can only yield to a literal value"
    package: "ember-source"
    versions: ">=2.12.0 <3.25.0"
    note: "Also for `(has-block)` with an argument that is not a string."
  - text: "(${keyword}) can only receive a string literal as its first argument"
    package: "ember-source"
    versions: ">=3.25.0"
    note: "For `(has-block)`."
  - text: "debugger does not take any positional arguments"
    package: "ember-source"
    versions: ">=2.13.0"
  - text: "(${keyword}) requires a ${keyword} definition or identifier as its first positional parameter, did not receive any parameters."
    package: "ember-source"
    versions: ">=3.25.0"
    note: "For `component`, and from 3.27 on for `helper` and `modifier`."
  - text: "The ${keyword} keyword requires at least one positional arguments ${location}"
    package: "ember-source"
    versions: ">=3.27.0"
    note: "For `helper` and `modifier` in `.hbs` files. An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      | Use | Arguments |
      | --- | --- |
      | `{{#if x}}`, `{{#unless x}}` | one condition |
      | `{{if x a b}}` | a condition and one or two values |
      | `{{#each list key="id" as \|item\|}}` | one list, and `key` |
      | `{{#let a b as \|x y\|}}` | one or more values, and no `{{else}}` |
      | `{{#in-element el insertBefore=null}}` | one element |
      | `{{yield a to="name"}}` | `to` with a string that is written out |

      A helper in the condition needs parentheses: `{{#if (eq @a @b)}}`.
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
          {{#if}}Open{{/if}}
        </template>
    run: pnpm build
---

These are part of the template language, so the compiler checks their arguments. The most common cause is a missing pair of parentheses.
