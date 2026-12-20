import { globSync } from "node:fs";

export const skillCount = globSync("*/SKILL.md", { cwd: new URL("../../skills/", import.meta.url) }).length;
