---
title: "`<WelcomePage />` breaks the production build with Vite"
stage: build
messages:
  - text: '[vite]: Rolldown failed to resolve import "@embroider/virtual/components/welcome-page" from "${path}/app/templates/application.hbs".'
    package: vite
    versions: ">=8.0.0"
    note: "Only in `vite build`. The dev server and `vite build --mode development` work."
fixes:
  - kind: change-code
    steps: |
      Remove `<WelcomePage />` from `app/templates/application.hbs`, and `ember-welcome-page` from `package.json`. It is only the start page of a new app.
  - kind: upgrade-addon
    when: You want to keep the page
    package: ember-welcome-page
    version: "^7.0.0"
conflicts:
  - packages:
      ember-welcome-page: "<=4.1.0"
      "@embroider/vite": ">=1.0.0"
    note: "Only if the app renders `<WelcomePage />`."
reproductions:
  - packages:
      ember-welcome-page: "4.1.0"
      ember-source: "3.28.12"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-cli=4.12.3 devDependencies.ember-source=3.28.12
      echo '{{outlet}}' > app/templates/application.hbs
      npm install
      npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
      npm install --legacy-peer-deps --save-dev @embroider/vite@1.8.6 @embroider/core@4.6.11 @embroider/compat@4.1.30 vite@8.4.6
    files:
      app/templates/application.hbs: |
        <WelcomePage />
        {{outlet}}
    run: |
      npm install --legacy-peer-deps --save-dev ember-welcome-page@4.1.0 ember-source@3.28.12
      npx vite build
---

Old versions of `ember-welcome-page` leave their component out of production builds. In a classic build, an unknown component shows nothing. Vite looks for the file while it builds, and stops when it is not there.

If the name after `components/` is another one, your app uses a component, helper or modifier that no addon has.
