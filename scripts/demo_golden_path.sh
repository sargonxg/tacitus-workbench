#!/usr/bin/env bash
# Mirror docs/GOLDEN_PATH.md: build showcase and print the Policy briefing URL.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/apps/workbench"
if [[ ! -d node_modules ]]; then
  npm ci --ignore-scripts --registry=https://registry.npmjs.org
fi
npm run typecheck
npm run build:showcase
cat <<MSG

Workbench golden path ready.
  Preview: npm run preview:showcase
  Then open: http://127.0.0.1:8767/?mode=workflow
  Click: Load recorded Syria briefing

Upstream KP (zero live model calls):
  https://github.com/sargonxg/TACITUS-Knowledge-Pipeline-open/blob/main/docs/GOLDEN_PATH.md
MSG
