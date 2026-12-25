import type { Fix } from "#app/types.ts";

export interface Command {
  /** Where the code goes, such as a file name. */
  label: string;
  code: string;
}

function spec(name: string, version?: string) {
  return version ? `"${name}@${version}"` : name;
}

function json(value: unknown) {
  return JSON.stringify(value, null, 2);
}

function overrides(name: string, version: string, parent?: string): Command[] {
  return [
    {
      label: "pnpm-workspace.yaml",
      code: `overrides:\n  "${parent ? `${parent}>${name}` : name}": "${version}"`,
    },
    {
      label: "package.json, with npm",
      code: json({ overrides: parent ? { [parent]: { [name]: version } } : { [name]: version } }),
    },
    {
      label: "package.json, with yarn",
      code: json({ resolutions: { [parent ? `${parent}/${name}` : name]: version } }),
    },
  ];
}

/** The commands and config that a fix needs, written out from its fields. */
export function commandsFor(fix: Fix): Command[] {
  const { package: name, version, parent, replacement, packages } = fix;

  switch (fix.kind) {
    case "migrate-off-addon": {
      const remove = `pnpm remove ${name}`;

      return [
        { label: "Terminal", code: replacement ? `${remove}\npnpm add ${replacement}` : remove },
      ];
    }

    case "upgrade-addon":
      return name ? [{ label: "Terminal", code: `pnpm add ${spec(name, version)}` }] : [];
    case "install-polyfill":
      return name ? [{ label: "Terminal", code: `pnpm add -D ${spec(name, version)}` }] : [];
    case "realign-dependencies": {
      const specs = Object.entries(packages ?? {}).map((entry) => spec(...entry));

      return [{ label: "Terminal", code: `pnpm add ${specs.join(" ")}` }];
    }

    case "pin-dependency":
      return name && version ? overrides(name, version, parent) : [];
    default:
      return [];
  }
}
