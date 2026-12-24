import { pageTitle } from "ember-page-title";

import { ErrorDetails } from "#components/error-details.gts";

import type { ErrorEntry } from "#app/types.ts";
import type { TOC } from "@ember/component/template-only";

/** A page title is plain text, so it has no `code`. */
function plain(title: string) {
  return title.replaceAll("`", "");
}

<template>
  {{pageTitle (plain @model.title)}}

  <ErrorDetails @entry={{@model}} />
</template> satisfies TOC<{ Args: { model: ErrorEntry } }>;
