# Golden path · Knowledge Pipeline → Policy briefing

Inspect the advantage of citations beside sources: open a recorded Syria negotiation-policy draft from the [TACITUS Knowledge Pipeline](https://github.com/sargonxg/TACITUS-Knowledge-Pipeline-open) and follow each claim to its exact quotation and qualifications. Short advantage statement: [ADVANTAGE.md](ADVANTAGE.md).

First-screen note: the showcase defaults to Native Context. Use `?mode=workflow` or the **Policy briefing** tab, then **Load recorded Syria briefing**.

Upstream (build + recorded agent replay, zero live provider calls):  
[KP `docs/GOLDEN_PATH.md`](https://github.com/sargonxg/TACITUS-Knowledge-Pipeline-open/blob/main/docs/GOLDEN_PATH.md) · script `reference-pipeline/scripts/golden_path_syria.sh`

Import target: `workflow-result.json` (`tacitus-policy-workflow/1`), also shipped here as `apps/workbench/public/examples/syria-policy-workflow.json`.

## One-shot helper

```sh
bash scripts/demo_golden_path.sh
```

Builds the showcase and prints the Policy briefing URL (`?mode=workflow`).

## Commands verified in this environment

From the Workbench repository root:

```sh
cd apps/workbench
npm ci --ignore-scripts --registry=https://registry.npmjs.org
npm run typecheck
npm run build:showcase
npm run build:policy
```

Receipts from this run:

- `npm ci` — 30 packages audited, **0 vulnerabilities** reported by npm.
- `npm run typecheck` — exit 0.
- `npm run build:showcase` — Vite production build of `showcase-dist/` (includes Policy desk chunk).
- `npm run build:policy` — Vite production build of `policy-dist/` plus copy of `examples/syria-policy-workflow.json`.

```sh
npm run preview:showcase
```

HTTP checks against the loopback preview:

- `http://127.0.0.1:8767/` → **200**
- `http://127.0.0.1:8767/?mode=workflow` → **200**

Policy reader unit suite (no browser):

```sh
node --test tests/policy-workflow.test.mjs
```

Result: **12 passed**, 0 failed.

Cross-repo fixture check (this run):

- KP `reference-pipeline/examples/syria-negotiation/agent-step-2/workflow-result.json`
- Workbench `apps/workbench/public/examples/syria-policy-workflow.json`
- **byte-identical** (21 235 bytes); `run.model_calls` = 2; `run.usage.total_tokens` = 2427; same `context_sha256`.

## What to inspect in the UI

1. Open `http://127.0.0.1:8767/?mode=workflow` (or choose **Policy briefing**).
2. Click **Load recorded Syria briefing** — or import a `workflow-result.json` produced by the KP golden path.
3. Select a draft item: the supporting quotation, interpretation and qualification literals appear beside the claim.
4. Expand the agent run: two steps, evidence IDs inspected before drafting, recorded provider usage (2055 prompt / 2427 total tokens).
5. Export unchanged bytes; a tampered import must clear the previous draft.

Reader guide and screenshots: [apps/workbench/docs/policy-workflow.md](../apps/workbench/docs/policy-workflow.md).

## Boundary

This viewer makes **no model call**. It checks capsule checksum, citation attachments and qualification spans. It does not verify semantic entailment, current applicability or expert approval. The result is not a native Context, DIALECTICA capsule or PRAXIS attachment.
