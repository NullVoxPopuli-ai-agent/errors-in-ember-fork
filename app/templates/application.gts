import { LinkTo } from "@ember/routing";
import { pageTitle } from "ember-page-title";

<template>
  {{pageTitle "Errors in Ember"}}

  <header class="site">
    <LinkTo @route="index" class="home">Errors in Ember</LinkTo>
    <a
      href="https://github.com/NullVoxPopuli/errors-in-ember/blob/main/CONTRIBUTING.md"
      class="add"
    >Add an error</a>
  </header>

  <main>{{outlet}}</main>

  <style scoped>
    .site {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1rem;
      padding: 1.25rem 0;
    }

    .home {
      color: inherit;
      font-weight: 700;
      text-decoration: none;
    }

    .home:hover {
      color: var(--accent);
    }

    main {
      padding: 2rem 0 5rem;
    }
  </style>
</template>
