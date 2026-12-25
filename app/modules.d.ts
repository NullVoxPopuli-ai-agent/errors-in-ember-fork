declare module "virtual:errors" {
  import type { ErrorSummary } from "#app/types.ts";

  const errors: ErrorSummary[];
  export default errors;
}

declare module "virtual:blueprints" {
  import type { Blueprints } from "#app/types.ts";

  const blueprints: Blueprints;
  export default blueprints;
}
