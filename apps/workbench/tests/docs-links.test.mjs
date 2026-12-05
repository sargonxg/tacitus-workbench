import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const repoRoot = resolve(here, "../../..");
const docsToCheck = [
  resolve(repoRoot, "README.md"),
  resolve(repoRoot, "docs/TOUR.md"),
  resolve(repoRoot, "docs/ADVANTAGE.md"),
  resolve(repoRoot, "docs/GOLDEN_PATH.md"),
];
const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;

test("README and TOUR relative links resolve", () => {
  const missing = [];
  for (const markdownPath of docsToCheck) {
    const text = readFileSync(markdownPath, "utf8");
    for (const match of text.matchAll(linkPattern)) {
      const target = match[1].trim();
      if (!target || target.startsWith("#")) continue;
      if (target.startsWith("http://") || target.startsWith("https://") || target.startsWith("mailto:")) continue;
      const pathPart = target.split("#", 1)[0];
      if (!pathPart) continue;
      const resolved = resolve(markdownPath, "..", pathPart);
      if (!existsSync(resolved)) missing.push(`${markdownPath} -> ${target}`);
    }
  }
  assert.deepEqual(missing, []);
});
