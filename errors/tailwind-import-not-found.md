---
title: "PostCSS can't find the files of Tailwind"
stage: build
messages:
  - text: "Failed to find 'tailwindcss/base'"
    package: "postcss-import"
    note: "Shown as `Build Error (PostcssCompiler)`, with `ember-cli-postcss`."
fixes:
  - kind: change-code
    steps: |
      Use the directives of Tailwind, up to version 3:

      ```diff
      -@import "tailwindcss/base";
      -@import "tailwindcss/components";
      -@import "tailwindcss/utilities";
      +@tailwind base;
      +@tailwind components;
      +@tailwind utilities;
      ```
  - kind: change-config
    when: "The file is from another package"
    steps: |
      Give `postcss-import` the folder of the project: `require("postcss-import")({ path: ["node_modules"] })`.
  - kind: change-config
    when: "Your app uses Vite"
    steps: |
      Follow the instructions of Tailwind for Vite, and remove `ember-cli-postcss`.
related:
  - embroider-virtual-specifier-unexpected
links:
  - title: "Forum: Postcss-import problem with TailwindCSS"
    url: https://discuss.emberjs.com/t/16595
---

Since ember-cli 3.5, the build works in the temporary folder of the computer. From there, PostCSS does not see the `node_modules` of your project.
