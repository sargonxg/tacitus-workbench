# TACITUS Workbench · Verified local tour

This walkthrough contains only commands verified in this environment.

## 1) Install dependencies

```sh
cd apps/workbench
npm ci --ignore-scripts --registry=https://registry.npmjs.org
```

## 2) Build and preview the static explorer

```sh
npm run typecheck
npm run build:showcase
npm run preview:showcase
```

Open `http://127.0.0.1:8767/`. Default landing is Native Context (July 1914). For the Syria policy draft, open `http://127.0.0.1:8767/?mode=workflow` or choose **Policy briefing**, then **Load recorded Syria briefing**. Why that path matters: [ADVANTAGE.md](ADVANTAGE.md) · [GOLDEN_PATH.md](GOLDEN_PATH.md).

## 3) Build and run recorded mode

```sh
npm run build
npm start
```

Open `http://127.0.0.1:4317/`.

## 4) Run tests (CI-style interface suite)

```sh
npx playwright install chromium
npm test
node scripts/verify-inventory.mjs
```

## Related guides

- [Advantage: citations beside sources](ADVANTAGE.md)
- [Golden path · KP → Policy briefing](GOLDEN_PATH.md)
- [Context explorer](../apps/workbench/docs/context-explorer.md)
- [Policy workflow reader](../apps/workbench/docs/policy-workflow.md)
- [Operational architecture](OPERATIONAL_ARCHITECTURE.md)
