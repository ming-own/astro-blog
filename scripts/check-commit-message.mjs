import { readFileSync } from "node:fs";

const filePath = process.argv[2];

if (!filePath) {
  console.error("Usage: node scripts/check-commit-message.mjs <commit-msg-file>");
  process.exit(1);
}

const message = readFileSync(filePath, "utf8").trim();
const firstLine = message.split(/\r?\n/, 1)[0] ?? "";
const allowed =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9._-]+\))?!?: .{1,72}$/;
const ignoredPrefixes = ["Merge ", "Revert ", "fixup!", "squash!"];

if (ignoredPrefixes.some((prefix) => firstLine.startsWith(prefix))) {
  process.exit(0);
}

if (!allowed.test(firstLine)) {
  console.error(`
Invalid commit message:
  ${firstLine}

Use Conventional Commits:
  feat(blog): add content collections
  fix(layout): correct mobile spacing
  docs: update deployment notes

Allowed types:
  feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert
`);
  process.exit(1);
}
