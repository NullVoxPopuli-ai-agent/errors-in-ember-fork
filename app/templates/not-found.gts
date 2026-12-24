import { LinkTo } from "@ember/routing";
import { pageTitle } from "ember-page-title";

<template>
  {{pageTitle "Page not found"}}

  <h1>There is no page here</h1>
  <p><LinkTo @route="index">Search all errors</LinkTo></p>
</template>
