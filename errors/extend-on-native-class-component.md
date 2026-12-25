---
title: "`.extend()` on a component that is now a native class"
stage: runtime
messages:
  - text: "Class constructor ${name} cannot be invoked without 'new'"
    package: "ember-source"
    note: "For example `Button`, from `BsButton.extend({})`."
fixes:
  - kind: change-code
    steps: |
      Write your component as a native class:

      ```diff
      -export default BsButton.extend({
      -  type: "success",
      -});
      +export default class MyButton extends BsButton {
      +  type = "success";
      +}
      ```
  - kind: pin-dependency
    when: "It comes from `ember-bootstrap`, and your Ember is older than 3.16"
    package: "ember-bootstrap"
    version: "^3.1.4"
related:
  - class-constructor-without-new
links:
  - title: "Forum: Class constructor Class cannot be invoked without new"
    url: https://discuss.emberjs.com/t/18023
---

An update of an addon can change its components to native classes, as `ember-bootstrap` 4 did. `.extend()` calls the old class like a function, and native classes do not allow that.
