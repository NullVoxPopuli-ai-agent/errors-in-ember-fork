---
title: "Node or FastBoot gets JavaScript that is too new for it"
stage: boot
messages:
  - text: "Unexpected token '.'"
    package: "node"
    note: "Node prints it as a `SyntaxError`, below a line with `?.`."
  - text: "Unexpected token '?'"
    package: "node"
    note: "The same, for `??`."
fixes:
  - kind: change-config
    when: "The file is in `node_modules`, for example in `ember-cli`"
    steps: |
      Update Node. The [table of ember-cli](https://github.com/ember-cli/ember-cli/blob/master/docs/node-support.md) shows which versions work. `node --version` shows the one that runs, which on Linux can be an old one from the system.
  - kind: change-config
    when: "The file is `assets/vendor.js` or your app, and you use FastBoot"
    steps: |
      Add Node to `config/targets.js`:

      ```diff
       module.exports = {
         browsers,
      +  node: "current",
       };
      ```

      If the server has another version of Node than the build, write that version.
related:
  - cli-node-version
  - node-version-incompatible
links:
  - title: "Forum: Ember CLI fails after install on Ubuntu 22.04"
    url: https://discuss.emberjs.com/t/20288
  - title: "Forum: Empress - run error"
    url: https://discuss.emberjs.com/t/18525
  - title: "Forum: Help needed: The data argument"
    url: https://discuss.emberjs.com/t/18061
---

Node 12 and older do not know `?.` and `??`. ember-cli uses them in its own code. FastBoot runs your app in Node, but Babel only looks at the browsers in `config/targets.js`, and those know the syntax.
