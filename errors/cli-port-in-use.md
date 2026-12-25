---
title: "The port for the development server or live reload is in use"
stage: build
messages:
  - text: 'The "${key}" alias is already in use by the "${key}" option and cannot be used by the "${value}" option. Please use a different alias.'
    package: "ember-cli"
    versions: ">=0.1.15"
  - text: "Port ${port} is already in use."
    package: "ember-cli"
    versions: ">=2.4.3"
  - text: "Could not serve on http://${host}:${port}. It is either in use or you do not have permission."
    package: "ember-cli"
    versions: ">=0.0.47"
  - text: "Livereload failed on port ${port}.  It is either in use or you do not have permission."
    package: "ember-cli"
    versions: ">=0.0.47 <1.13.0"
  - text: "Livereload failed on ${url}.  It is either in use or you do not have permission."
    package: "ember-cli"
    versions: ">=1.13.0"
  - text: |-
      ${message}
      Livereload failed on 'https://${liveReloadHost}:${liveReloadPort}', It may be in use.
    package: "ember-cli"
    versions: ">=3.4.1"
  - text: |-
      ${message}
      Livereload failed on 'http://${liveReloadHost}:${liveReloadPort}', It may be in use.
    package: "ember-cli"
    versions: ">=3.4.1"
fixes:
  - kind: change-config
    steps: |
      Stop the other process, or choose another port.

      ```sh
      ember serve --port 4300 --live-reload-port 7300
      ```

      `lsof -i :4200` shows who has the port. A port below 1024 needs special rights.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    run: 'node -e "require(''http'').createServer().listen(4201)" & sleep 1; npx ember serve --port 4201'
---

Often an `ember serve` from another terminal is still running.
