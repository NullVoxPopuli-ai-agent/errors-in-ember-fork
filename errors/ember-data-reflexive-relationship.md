---
title: "A model has a relationship to itself without `inverse`"
stage: runtime
messages:
  - text: "Detected a reflexive relationship by the name of '${name}' without an inverse option. Look at http://emberjs.com/guides/models/defining-models/#toc_reflexive-relation for how to explicitly specify inverses."
    package: "ember-data"
    versions: ">=2.3.0 <2.16.0"
    note: "A warning."
  - text: "Detected a reflexive relationship by the name of '${name}' without an inverse option. Look at https://emberjs.com/guides/models/defining-models/#toc_reflexive-relation for how to explicitly specify inverses."
    package: "ember-data"
    versions: ">=2.16.0 <2.17.0"
    note: "A warning."
  - text: "Detected a reflexive relationship by the name of '${name}' without an inverse option. Look at https://guides.emberjs.com/current/models/relationships/#toc_reflexive-relations for how to explicitly specify inverses."
    package: "ember-data"
    versions: ">=2.17.0 <4.7.0"
    note: "A warning."
  - text: "Detected a reflexive relationship named '${name}' on the schema for '${relationshipType}' without an inverse option. Look at https://guides.emberjs.com/current/models/relationships/#toc_reflexive-relations for how to explicitly specify inverses."
    package: "ember-data"
    versions: ">=4.7.0 <5.3.13"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      ```js
      @belongsTo("folder", { async: false, inverse: "children" }) parent;
      @hasMany("folder", { async: false, inverse: "parent" }) children;
      ```

      Use `inverse: null` if the two sides are not connected, as with "similar products".
related:
  - ember-data-relationship-options-required
---

When both sides are the same model, ember-data can't tell which field belongs to which.
