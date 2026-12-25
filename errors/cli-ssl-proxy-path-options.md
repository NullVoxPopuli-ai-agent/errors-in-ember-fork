---
title: "An option of `ember serve` or `ember test` points to nothing"
stage: build
messages:
  - text: 'SSL key couldn''t be found in "${sslKey}", please provide a path to an existing ssl key file with --ssl-key'
    package: "ember-cli"
    versions: ">=0.2.7"
  - text: 'SSL certificate couldn''t be found in "${sslCert}", please provide a path to an existing ssl certificate file with --ssl-cert'
    package: "ember-cli"
    versions: ">=0.2.7"
  - text: |-
      You need to include a protocol with the proxy URL.
      Try --proxy http://${proxy}
    package: "ember-cli"
    versions: ">=0.1.15 <1.13.15"
  - text: "You need to include a protocol with the proxy URL.${EOL}Try --proxy http://${proxy}"
    package: "ember-cli"
    versions: ">=1.13.15"
  - text: "The path ${path} does not exist. Please specify a valid build directory to test."
    package: "ember-cli"
    versions: ">=1.13.15"
  - text: "The path ${path} does not exist. Please specify a valid build directory to serve."
    package: "ember-cli"
    versions: ">=3.4.1"
  - text: "ember-cli expected ./server/index.js to be the entry for your mock or proxy server"
    package: "ember-cli"
    versions: ">=0.1.15"
  - text: "Using a build destination path of `${outputPath}` is not supported."
    package: "ember-cli"
    versions: ">=0.0.47"
fixes:
  - kind: change-config
    steps: |
      Paths start from the folder of the project, and the proxy needs `http://`.

      ```sh
      ember serve --proxy http://localhost:3000 --ssl --ssl-key ssl/server.key --ssl-cert ssl/server.crt
      ember test --path dist
      ```

      Run `ember build` before you use `--path`. Do not build into the project folder itself.
reproductions:
  - title: 'SSL key couldn''t be found in "${sslKey}", please provide a path to an existing ssl key…'
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    run: npx ember serve --ssl
  - title: "You need to include a protocol with the proxy URL. Try --proxy http://${proxy}"
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    run: "npx ember serve --proxy localhost:3000"
---

ember-cli checks these options before it starts.
