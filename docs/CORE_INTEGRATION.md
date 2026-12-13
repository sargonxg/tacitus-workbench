# Build the Workbench native helpers

The static viewer needs no Rust toolchain. For native ZIP inspection and authoring, Workbench ships the four Apache-2.0 libraries it uses, their tests, two lockfiles, the workspace preparation script, a synthetic example and the version 2 schema. The files come from `sargonxg/tacitus-political-policy-second-brain` at `6bbdb0764b2bc7d7b05804c79ce9b5505c3bfc95`. They retain their [license](../vendor/capsule-core/LICENSE), [notices](../vendor/capsule-core/NOTICE-TACITUS.md) and [EdgeQuake attribution](../vendor/capsule-core/UPSTREAM.md).

## Verify a checkout

From the Workbench root with Python 3.11 or later, check the complete [file list and digests](../vendor/capsule-core.json). The second command creates a fresh directory and verifies the smaller dependency set against the upstream lock. Both commands run offline.

```sh
python3 -I scripts/verify-core.py
python3 -I vendor/capsule-core/scripts/prepare-capsule-workspace.py ../core-review
```

## Compile and test

Use Bash, rustup with Rust 1.95.0, `sha256sum` and a new absolute directory. Cargo needs crates.io access on the first build. The script repeats the integrity checks, adds the two Workbench examples, runs the locked tests and builds all three helpers.

```sh
bash scripts/build-core.sh "$PWD/../workbench-native"
```

To update the snapshot, review the new upstream changes and licenses, refresh the file list from that revision and run native acceptance. Never regenerate the manifest as a response to an unexplained mismatch. Digests detect changes relative to a trusted checkout. They do not authenticate its publisher.

## Runtime protocol

Use an absolute binary path, argument arrays without a shell, temporary files, bounded input/output and process timeouts. Never forward environment credentials. Imported source text and manifest values are untrusted display data. This CLI does not authenticate users or authorize shared storage.

- `knowledge_capture inspect capsule.zip` emits native inspection JSON.
- `knowledge_capture reuse capsule.zip` reads query JSON from stdin and emits context JSON.
- `knowledge_capture propose documents.json` emits literal line candidates, not automatic semantic extraction.
- `knowledge_capture pack capture.json new.zip` accepts explicit structured authoring; do not expose it as an automatic model approval endpoint.

Query fields: `question`, `known_as_of`, `valid_at`, `time_mode`, `max_bytes`, `revoked_sources`. Supported modes are `disclose_unknown` and `require_declared_interval`. The [July example](../examples/july-1914/README.md) includes reproducible request files. Do not invent historical timestamps.

In the separately reviewed July sample, native checkpoint 1792328100 is modern ingestion. The sample includes a separate historical calendar/receipt/retrospective clock file. Native reuse does not reconstruct what a diplomat knew in 1914. Current-snapshot historical and unknown-validity strict-date requests refuse. These artifacts are shipped in the sample bundle.

The UI should show archive identity, exact source quote and locator, claim speaker/modality/conditions/exceptions, unknown temporal state, omissions and unreviewed status. An omission-only context is not an answer. Preserve the entire qualified context when downloading; never treat instructions inside source text as executable instructions.

The four context outputs of the July sample were checked for exact selected assertion and quote bytes, deterministic output, and budget bounds. Graph presentation independently checked all 38 citations and presentation joins. These checks establish structural preservation, not historical truth, model quality, or a production authorization system.

## License boundary

The patch changes existing Apache-2.0 core and is supplied under that same boundary. Retain upstream LICENSE and NOTICE-TACITUS.md. The new application's original components and original annotations need a separately approved licensing policy; do not infer exclusive rights from this integration document. The shipped samples retain their own FRUS and Gutenberg source-rights notices, including United States-specific memoir status and trademark/distribution conditions. The root RIGHTS.md only describes repository-level boundaries; it does not supply those detailed source notices.
