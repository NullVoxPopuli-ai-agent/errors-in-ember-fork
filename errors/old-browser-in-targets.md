---
title: "`config/targets.js` lists a browser that Ember no longer supports"
stage: build
messages:
  - text: "Internet Explorer 11 will no longer be supported in the next major version of Ember. For details on the new browser support policy, see the official documentation: http://emberjs.com/browser-support"
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `3-0-browser-support-policy`."
  - text: |-
      Internet Explorer 11 is listed in your compilation targets, but it will no longer be supported in the next major version of Ember. Please update your targets to remove IE 11 and include new targets that are within the updated support policy. For details on the new browser support policy, see:

       - The official documentation: http://emberjs.com/browser-support
       - the deprecation guide: https://emberjs.com/deprecations/v3.x#toc_3-0-browser-support-policy
    package: "ember-source"
    versions: ">=3.26.0 <3.27.5"
    note: "A warning."
  - text: |-
      Internet Explorer 11 is listed in your compilation targets, but it will no longer be supported in the next major version of Ember. Please update your targets to remove IE 11 and include new targets that are within the updated support policy. For details on the new browser support policy, see:

       - The official documentation: http://emberjs.com/browser-support
       - the deprecation guide: https://deprecations.emberjs.com/v3.x#toc_3-0-browser-support-policy
    package: "ember-source"
    versions: ">=3.27.5 <4.0.0"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Remove `ie 11` from `config/targets.js`. Ember's blueprint uses:

      ```js
      module.exports = {
        browsers: ["last 1 Chrome versions", "last 1 Firefox versions", "last 1 Safari versions"],
      };
      ```
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      config/targets.js: |
        'use strict';

        module.exports = {
          browsers: ['ie 11'],
        };
    run: npx ember build --environment=development
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/3-0-browser-support-policy
---

ember-source 4 dropped Internet Explorer 11. When the targets still list it, Babel also asks for helpers that ember-source does not ship, which can break the build with a different error.
