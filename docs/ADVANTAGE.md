# Advantage: citations beside sources

The Workbench’s inspectable value is a **read-only inspector** that keeps a draft
claim next to its exact quotation, interpretation and retained qualifications —
not a fluent summary that drops the evidence.

## What stays inspectable

| Layer | What you can reopen |
| --- | --- |
| Citation | Exact quote and statement IDs attached to each draft item |
| Qualification | Conditions the draft may omit; shown beside the claim |
| Agent run | Recorded steps, inspected evidence IDs and provider usage |
| Formats | Native Context, research selection, semantic prep and policy workflow stay separate modes |

## Recorded vs live

- **Recorded** (default showcase path): load the committed Syria briefing or July 1914 context. No model call; checksums check file consistency, not semantic truth.
- **Live / native** (separate opt-in): query or author a capsule only after the pinned core and explicit local flags. Recorded demos never silently substitute for a failed live request.

## First-screen path (Syria / Policy briefing)

The static landing defaults to **Native Context** (July 1914). Syria / policy mode is one click or one query param away — easy to miss on first open:

1. Preview: `npm run build:showcase && npm run preview:showcase`
2. Open **http://127.0.0.1:8767/?mode=workflow** (or choose **Policy briefing** in the format switch)
3. Click **Load recorded Syria briefing**
4. Select a draft item: quotations and qualifications appear beside the claim

Full receipts: [GOLDEN_PATH.md](GOLDEN_PATH.md). Upstream build (zero live provider calls): KP `reference-pipeline/scripts/golden_path_syria.sh`.

## Non-claims

- The viewer does not generate, approve or attach to PRAXIS.
- Capsule checksum and citation attachment checks are not entailment or expert approval.
- Policy workflow JSON (`tacitus-policy-workflow/1`) is not a native Context or DIALECTICA capsule.
