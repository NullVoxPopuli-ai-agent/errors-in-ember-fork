---
title: "pnpm refuses a version because it is too new"
stage: install
messages:
  - text: "Version ${version} (released ${age} ago) of ${package} does not meet the minimumReleaseAge constraint"
    package: "pnpm"
    note: "pnpm 10. The code is `ERR_PNPM_NO_MATURE_MATCHING_VERSION`."
  - text: "${count} versions do not meet the minimumReleaseAge constraint:"
    package: "pnpm"
    note: "Newer versions of pnpm. The code is `ERR_PNPM_NO_MATURE_MATCHING_VERSION`."
fixes:
  - kind: pin-dependency
    when: "You can use another version"
    package: "ember-modifier"
    version: "4.3.0"
    steps: |
      Install an older version of the package, or wait until the version is old enough.
  - kind: change-config
    when: "You trust the new version, and need it now"
    steps: |
      Exclude the package in `pnpm-workspace.yaml`:

      ```yaml
      minimumReleaseAgeExclude:
        - ember-source
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 
      printf 'minimumReleaseAge: 50000000\n' >> pnpm-workspace.yaml
    run: pnpm add -D ember-modifier@4.3.0
---

The setting protects against packages that were published by an attacker and removed soon after. An upgrade to a release from the same day runs into it. The package in the message can be a dependency of the one that you install.
