---
title: "A relationship has the same record twice"
stage: runtime
messages:
  - text: |-
      ${reason} Found duplicates for the following records within the new state provided to `<${identifierType}:${identifierLid}>.${key}`
      	- ${map}
    package: "ember-data"
    versions: ">=4.12.8 <5.0.0 || >=5.3.13"
  - text: |-
      ${reason} This behavior is deprecated. Found duplicates for the following records within the new state provided to `<${identifierType}:${identifierLid}>.${key}`
      	- ${map}
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-many-array-duplicates`."
  - text: "Expected all entries in the relationship to be unique, found duplicates"
    package: "ember-data"
    versions: ">=5.3.0"
  - text: "Cannot add a resource that is already present"
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Expected all entries in the relationship ${definitionType}:${key} to be unique, see log for a list of duplicate entry indeces"
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-unique-relationship-entries`."
fixes:
  - kind: change-code
    steps: |
      Remove duplicates before you set the relationship, or check first:

      ```js
      if (!post.tags.includes(tag)) post.tags.push(tag);
      ```

      If the duplicates come from the server, fix the query there.
---

A relationship is a set of records. Older versions dropped the second copy without telling you.
