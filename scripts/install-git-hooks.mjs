import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const gitDir = fileURLToPath(new URL("../.git", import.meta.url));

if (!existsSync(gitDir)) {
  console.log("Git hooks skipped: .git directory was not found.");
  process.exit(0);
}

try {
  execFileSync("git", ["config", "core.hooksPath", "scripts/git-hooks"], {
    stdio: "inherit",
  });
  console.log("Git hooks installed: core.hooksPath -> scripts/git-hooks");
} catch (error) {
  console.warn("Git hooks were not installed.", error.message);
}
