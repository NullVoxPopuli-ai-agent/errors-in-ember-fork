---
title: "A helper was passed as an argument without parentheses"
stage: build
messages:
  - text: |-
      The `${name}` helper was used in the `${moduleName}` template as `${arg}={{${name}}}`. This is ambigious between wanting the `${arg}` argument to be the `${name}` helper itself, or the result of invoking the `${name}` helper (current behavior). This implicit invocation behavior has been deprecated.

      Instead, please explicitly invoke the helper with parenthesis, i.e. `${arg}={{(${name})}}`.

      Note: the parenthesis are only required in this exact scenario where an ambiguity is present – where `${name}` referes to a global helper (as opposed to a local variable), AND the `${name}` helper invocation does not take any arguments, AND this occurs in a named argument position of a component invocation.

      We expect this combination to be quite rare, as most helpers require at least one argument. There is no need to refactor helper invocations in cases where this deprecation was not triggered.
    package: "ember-source"
    versions: ">=3.27.0 <5.9.0"
    note: "A deprecation warning, with the id `argument-less-helper-paren-less-invocation`."
  - text: "A resolved helper cannot be passed as a named argument as the syntax is ambiguously a pass-by-reference or invocation. Use the `{{helper 'foo-helper}}` helper to pass by reference or explicitly invoke the helper with parens: `{{(fooHelper)}}`."
    package: "ember-source"
    versions: ">=4.0.0"
fixes:
  - kind: change-code
    steps: |
      Say which one you mean.

      ```diff
      -<Card @date={{now}} />
      +<Card @date={{(now)}} />
      ```

      `{{(now)}}` calls the helper and passes the result. `{{helper "now"}}` passes the helper itself. For a property, write `{{this.now}}`.
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <Panel @time={{now}} />
      app/helpers/now.js: |
        import { helper } from '@ember/component/helper';

        export default helper(() => 'now');
      app/components/panel.hbs: |
        {{@time}}
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/argument-less-helper-paren-less-invocation
---

`@date={{now}}` could mean the helper or its result. ember-source 4.0 stopped guessing.
