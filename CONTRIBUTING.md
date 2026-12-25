# Add an error

Each error is one Markdown file, `errors/<slug>.md`. Name the file after the error, in kebab-case. The name becomes the URL.

Run `pnpm lint:errors` to check the format.

## Example

```markdown
---
title: "`inject` from `@ember/service` was removed"
stage: runtime
messages:
  - text: "Importing `inject` from `@ember/service` is deprecated. Please import `service` instead."
    package: ember-source
    versions: ">=6.3.0 <7.0.0"
    note: A deprecation warning, in development builds only.
fixes:
  - kind: change-code
    when: The import is in your own code
    steps: |
      Import `service` instead.
  - kind: install-polyfill
    when: The import is in a dependency
    package: babel-plugin-undeprecate-inject-from-at-ember-service
    url: https://github.com/NullVoxPopuli/undeprecate-inject-from-at-ember-service
    steps: |
      Add the plugin to your Babel config.
related:
  - another-entry
links:
  - title: Deprecation guide
    url: https://deprecations.emberjs.com/id/importing-inject-from-ember-service
---

Say why the error happens, in a few sentences of Markdown.
```

Quote a `text` or `title` that contains a backtick, a colon or a `#`, because YAML gives them a meaning.

## Fields

| Field           | Needed | What it is                                                                        |
| --------------- | ------ | --------------------------------------------------------------------------------- |
| `title`         | yes    | What went wrong, in plain words. Not a copy of the error text                     |
| `stage`         | yes    | When it appears: `install`, `build`, `types`, `lint`, `boot`, `runtime` or `test` |
| `messages`      | yes    | Every exact wording. See below                                                    |
| `fixes`         | yes    | What to do, most likely fix first. See below                                      |
| `awaiting`      | no     | Releases that people wait for, and their open pull requests. See below            |
| `affects`       | no     | The dependencies that an app needs to have the error. See below                   |
| `conflicts`     | no     | Versions that cause the error together. See below                                 |
| `reproductions` | no     | Steps that make the error happen. See below                                       |
| `related`       | no     | File names of other entries, without `.md`                                        |
| `links`         | no     | `title` and `url` of further reading                                              |
| body            | yes    | Why the error happens                                                             |

## Messages

Copy the text exactly, line breaks included. Do not correct its spelling.

Write `${name}` for a part that differs each time, such as a file path or a component name. Search matches any text there.

| Field      | Needed | What it is                                                                                |
| ---------- | ------ | ----------------------------------------------------------------------------------------- |
| `text`     | yes    | The exact text. Use `\|-` for more than one line                                          |
| `package`  | yes    | The npm package that prints it, such as `ember-source`, `ember-cli`, `vite` or `pnpm`     |
| `versions` | no     | The semver range of that package that prints this wording. Leave it out if nobody checked |
| `source`   | no     | URL of the code that prints it, or of a report that shows it                              |
| `note`     | no     | Anything else that tells this wording apart, such as "Only in development builds"         |

When the wording changes between versions, add one message for each wording to the same entry. Two errors belong in one entry only when they have the same cause and the same fixes.

## Fixes

Each fix has a `kind`. Use `when` to say who the fix is for, if there is more than one.
`steps` is Markdown. The page writes the install and override commands itself, so `steps` only needs the rest.

| `kind`                 | Use it to                                                        | Fields it needs           | Fields it can have       |
| ---------------------- | ---------------------------------------------------------------- | ------------------------- | ------------------------ |
| `migrate-off-addon`    | Leave an addon that is too old or has no maintenance             | `package`, `steps`        | `replacement`, `url`     |
| `upgrade-addon`        | Move to a version that works, such as the first v2 release       | `package`, `version`      | `steps`, `url`           |
| `pin-dependency`       | Override the version of a dependency of a dependency             | `package`, `version`      | `parent`, `steps`, `url` |
| `install-polyfill`     | Install and configure a polyfill                                 | `package`, `url`, `steps` | `version`                |
| `realign-dependencies` | Move packages that depend on each other back to a compatible set | `packages`                | `steps`, `url`           |
| `change-config`        | Change the config of the app or its tools                        | `steps`                   | `url`                    |
| `change-code`          | Change the code of the app                                       | `steps`                   | `url`                    |

- `version` is a semver range, in quotes.
- `packages` maps package names to semver ranges, such as `"@ember/test-helpers": "^5.0.0"`.
- `parent` limits a pin to the copy that this package depends on.
- `replacement` is the npm package to install instead of the addon.

## Awaiting

Use this when a fix is not released yet, or when the error goes away with a release that is still in the works. Link the open pull requests, so that readers can follow them.

```yaml
awaiting:
  - release: "`@rollup/plugin-babel` with support for Babel 8"
    checked: "2026-12-25"
    note: Version 7.2.1 accepts only `@babel/core` 7.
    pulls:
      - title: "feat(babel): allow Babel 8 alongside Babel 7"
        url: https://github.com/rollup/plugins/pull/2060
```

| Field     | Needed | What it is                                                                  |
| --------- | ------ | --------------------------------------------------------------------------- |
| `release` | yes    | The package, and what its release will bring                                |
| `checked` | yes    | The day you last looked at the pull requests, as `"YYYY-MM-DD"`             |
| `note`    | no     | Markdown: what holds the release up, or what to do until then               |
| `pulls`   | yes    | `title` and `url` of the open GitHub pull requests that lead to the release |

Run `pnpm check:upstream` to find linked pull requests that have merged or closed since. A workflow runs it every week. When it fails:

- **Merged and released:** remove the item, and put the new version in `fixes`.
- **Merged, not released:** remove the item, and say in the body which release will have it.
- **Closed:** link the pull request that replaced it, or remove the item.

## Affected apps

The filters for a blueprint and a package.json hide an error when the app does not have the package that prints it, or has other versions of it. A package that always comes with another one, such as `@babel/parser` with `@babel/core`, is in the list `parts` of `app/utils/project.ts`. Add `affects` when the error also depends on other packages.

```yaml
affects:
  - packages:
      ember-qunit: "<6.0.0"
  - packages:
      ember-cli: "*"
    without: ["@embroider/vite"]
```

| Field      | Needed | What it is                                                                           |
| ---------- | ------ | ------------------------------------------------------------------------------------ |
| `packages` | yes    | Semver ranges, in quotes. The app has every one of these packages, in these versions |
| `without`  | no     | Packages that the app does not have                                                  |

- Any one item of the list is enough.
- For an error that comes from an upgrade, include the versions before it and the first major version with the error. An app that is further along went through that upgrade already.
- Leave it out when another cause can give the same error in any app.

## Conflicts

Add conflicts when the error comes from versions that do not work together. The site reports them to someone who chooses their package.json.

```yaml
conflicts:
  - packages:
      ember-cli: ">=5.0.0"
      ember-source: "<4.0.0"
  - packages:
      ember-source: ">=5.0.0"
    without: ["@ember/string"]
    note: Only when an addon imports `@ember/string`.
```

| Field      | Needed | What it is                                                                           |
| ---------- | ------ | ------------------------------------------------------------------------------------ |
| `packages` | yes    | Semver ranges, in quotes. The app has every one of these packages, in these versions |
| `without`  | no     | Packages that the app does not have                                                  |
| `note`     | no     | When the conflict matters, in one sentence                                           |

- Any one item of the list is enough to cause the error.
- An item needs two packages, or one package and a `without`.
- Use the versions that you saw fail, up to the ones that worked. The site says "incompatible" when a whole range of the app is in the conflict, and "may be incompatible" when a part of it is.

## Reproductions

Add a reproduction only when you ran it and saw the error text. Someone with an empty folder must be able to follow it, or run it as a script.

```yaml
reproductions:
  - packages:
      ember-source: "7.4.2"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.4.2
    files:
      app/templates/application.gjs: |
        <template>{{this.oops}}</template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
```

| Field      | Needed | What it is                                                                                   |
| ---------- | ------ | -------------------------------------------------------------------------------------------- |
| `packages` | yes    | The exact versions, in quotes, of the packages that matter. No ranges                        |
| `project`  | yes    | Shell commands that make the project in an empty folder. End inside the project folder       |
| `files`    | no     | Files to write before `run`: a map of paths in the project to their whole content            |
| `run`      | yes    | Shell commands, in the project folder, that show the error                                   |
| `result`   | no     | Markdown: what to open or look at, when the error is not in the output of `run`              |
| `title`    | no     | What sets this one apart, when an entry has more than one, such as the wording that it shows |

- Pin the generator and each package that matters in the commands, so that they still work after new releases.
- To change or delete a generated file, write it whole in `files`, or use a command in `run`, such as `npm pkg set` or `rm`.
- Many entries can use the same `project`. Repeat it in each one, so that every page is complete.

## Blueprint versions

`blueprints.json` has the dependencies of a new app, for each blueprint version. The "Blueprint" and "Blueprint version" filters compare them with the `versions` of each message. After a new Ember release, or when an entry names a package for the first time, run `pnpm update:blueprints`.
