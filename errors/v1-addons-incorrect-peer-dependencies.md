---
title: "Embroider says that v1 addons resolve incorrect peer dependencies"
stage: build
messages:
  - text: |-
      Some V1 ember addons are resolving as incorrect peer dependencies. This makes it impossible for us to safely convert them to v2 format.
      See https://github.com/embroider-build/embroider/blob/main/docs/peer-dependency-resolution-issues.md for an explanation of the problem and suggestions for fixing it.

      ${violations}
    package: "@embroider/compat"
    versions: ">=3.2.0 <3.3.0"
  - text: |-
      Some V1 ember addons are resolving as incorrect peer dependencies. This makes it impossible for us to safely convert them to v2 format.

        👇 👇 👇
      👉 See https://github.com/embroider-build/embroider/blob/main/docs/peer-dependency-resolution-issues.md for an explanation of the problem and suggestions for fixing it.
        👆 👆 👆

      ${violations}

        👇 👇 👇
      👉 See https://github.com/embroider-build/embroider/blob/main/docs/peer-dependency-resolution-issues.md for an explanation of the problem and suggestions for fixing it.
        👆 👆 👆
    package: "@embroider/compat"
    versions: ">=3.3.0"
  - text: |-
      You have set process.env.I_HAVE_BAD_PEER_DEPS_AND_WANT_A_BROKEN_BUILD, so we're ignoring your broken peer deps. Please don't bother reporting any Embroider bugs until you unset it.
      ${violations}
    package: "@embroider/compat"
    versions: ">=3.2.0"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Look at the package that the message names. It is installed in two copies, and an addon sees another copy than your app. Find out why:

      ```sh
      pnpm why ember-source   # use the package from the message
      ```

      Then make all of them use one version. With pnpm, in `pnpm-workspace.yaml`:

      ```yaml
      overrides:
        "@ember/test-helpers": "^5.8.1"
      ```

      pnpm 9 and older read `pnpm.overrides` in `package.json`. npm uses `overrides` there, and yarn uses `resolutions`. Run `pnpm dedupe`, and install again.
  - kind: change-config
    when: "The versions are the same, but pnpm made two copies"
    url: "https://pnpm.io/settings"
    steps: |
      Two copies of one version appear when their own peer dependencies differ. Set `dedupePeerDependents: true` and `autoInstallPeers: false`, or add the missing peer to the `devDependencies` of your app.
  - kind: change-code
    when: "The addon is part of your monorepo"
    steps: |
      Set `dependenciesMeta.<addon>.injected: true` in the app's `package.json`, so that the addon gets the peers of the app and not its own `devDependencies`.
links:
  - title: "Embroider: the peer dependency resolution problem"
    url: https://github.com/embroider-build/embroider/blob/main/docs/peer-dependency-resolution-issues.md
---

Embroider rewrites each v1 addon as a normal package. That only works when the addon finds the same copy of its peers as the app does. `I_HAVE_BAD_PEER_DEPS_AND_WANT_A_BROKEN_BUILD` turns the check off, and the app then breaks in ways that are harder to explain.
