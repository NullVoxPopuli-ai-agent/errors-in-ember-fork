import type { FixKind, Stage } from "#app/types.ts";

export const fixLabels: Record<FixKind, string> = {
  "migrate-off-addon": "Migrate off the addon",
  "upgrade-addon": "Upgrade the addon",
  "pin-dependency": "Pin a dependency",
  "install-polyfill": "Install a polyfill",
  "realign-dependencies": "Realign dependencies",
  "change-config": "Change config",
  "change-code": "Change code",
};

export const stageLabels: Record<Stage, string> = {
  install: "during install",
  build: "during the build",
  types: "in type checking",
  lint: "in linting",
  boot: "when the app boots",
  runtime: "while the app runs",
  test: "in tests",
};

export function fixLabel(kind: FixKind) {
  return fixLabels[kind];
}

export function stageLabel(stage: Stage) {
  return stageLabels[stage];
}
