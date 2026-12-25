---
title: "Templates next to components need newer packages"
stage: build
messages:
  - text: "EEXIST: file already exists, symlink '${from}' -> '${to}'"
    package: "ember-cli-htmlbars"
    note: "The file is a component that has a `.js` and a `.hbs` file in `app/components`."
fixes:
  - kind: realign-dependencies
    packages:
      "ember-cli": ">=3.12.0"
      "ember-source": ">=3.13.0"
      "ember-cli-htmlbars": ">=4.2.0"
  - kind: change-code
    when: "You can't update yet"
    steps: |
      Move the template to `app/templates/components/`.
related:
  - component-template-set-twice
links:
  - title: "Forum: Ember Octane generate component -gc errors"
    url: https://discuss.emberjs.com/t/17702
---

Older versions turn `foo.hbs` into `foo.js`, which is also the name of the class file. Newer ones put the template into the class.
