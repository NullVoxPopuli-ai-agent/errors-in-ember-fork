import blueprints from "virtual:blueprints";
import errors from "virtual:errors";

import { ErrorSearch } from "#components/error-search.gts";

<template>
  <h1>Find out what an Ember error means and how to fix it</h1>

  <ErrorSearch @errors={{errors}} @blueprints={{blueprints}} />

  <style scoped>
    h1 {
      margin: 0 0 2rem;
    }
  </style>
</template>
