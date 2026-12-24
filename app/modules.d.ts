declare module "virtual:errors" {
  import type { ErrorSummary } from "#app/types.ts";

  const errors: ErrorSummary[];
  export default errors;
}
