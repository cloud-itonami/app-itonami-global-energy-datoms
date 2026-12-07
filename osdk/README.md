# OSDK definitions (dual-maintenance mode)

Generated Palantir OSDK definitions for this repository's EDN data
(Kanji #655, Phase 2 / Wave 1, Yataverse item 880).

**The `.edn` files remain canonical.** Nothing here replaces them; every `.edn`
file in the repository is unchanged. The `.mts` files mirror them and are
checked against them by `osdk/parity.mts`. Until cutover, edit the `.edn` and
regenerate; never hand-edit the generated `.mts`. (The generated file headers
say ".mts is canonical"; that is the generator's cutover wording, not the
current mode.)

| Path | What |
|---|---|
| `ontology.mts` | `@osdk/maker` ontology: `EdnArtifactIndex` + 36 inferred object types, 36 links, create/modify actions |
| `data/*.osdk.mts` | one typed data module per EDN data file (16), with `CANONICAL_EDN_FORMS` |
| `index.mts` | barrel with package metadata and module list |
| `parity.mts` | lossless EDN ↔ `.osdk.mts` parity gate |
| `tools/edn-parser.mts` | EDN parser vendored unchanged from the generator |

## Commands

```sh
pnpm osdk:parity    # no install needed (Node >= 22.18); exits 1 on any drift
pnpm install        # only for osdk:compile
pnpm osdk:compile   # compiles ontology.mts to osdk/ontology.json (gitignored)
```

CI runs both in `.github/workflows/osdk-parity.yml`.

`osdk:parity` covers the git-tracked `.edn` files only (the `.sources/` and
`.joins/` checkouts are never in scope). It skips toolchain configs
(`deps.edn`, `nbb.edn`, `cljk-origin.edn`, `sources.lock.edn`), sensitive files
and GFTD/MITHRIL paths, and fails on: canonical EDN mismatch, source sha256
drift (the `.edn` changed without regenerating), unmapped keys, tagged-literal
count mismatch, malformed seed records, a data `.edn` with no module, or an
orphan module.

## Deferred large files

Four EDN data files are above the generator's 2 MiB ceiling and have no
module yet. Their generated modules would be far too large to commit:

| EDN | EDN size | generated `.osdk.mts` |
|---|---:|---:|
| `data/series/worldbank-wdi-2000-2023.datascript-tx.edn` | 3.8 MB | 16.6 MB |
| `data/series/owid-electricity-1920-2025.datascript-tx.edn` | 4.5 MB | 22.2 MB |
| `data/series/worldbank-wdi-2000-2023.kotoba.edn` | 7.8 MB | 47.9 MB |
| `data/series/owid-electricity-1920-2025.kotoba.edn` | 10.3 MB | 65.8 MB |

All four parse and reached 100% lossless parity in a local full run; they
are left out only for size. `osdk:parity` still parses each one and reports it
as `DEFER`; any data `.edn` at or below 2 MiB without a module is a `FAIL`.

## Provenance

Generated from `origin/main` at `f588e0f` with the EDN-to-OSDK generator
(Kanji #655), run unmodified with repo-relative source paths and
`maxFileBytes = 2 MiB`:

| File | sha256 |
|---|---|
| `generator.mts` | `2b0d807ac7592ea12b3a01e4caede2a6b0c8ad22c93fa4f4eb2cc39e31a74ebb` |
| `edn-parser.mts` (vendored as `tools/edn-parser.mts`) | `d85210019e88110cdb3724321a133de841497060f2e2db00bbbd1c0ee3203c39` |
| `parity.mts` (generator side) | `3ae886c638de4d01c6eef7ad2658ac1bc4caea297e5d5b0fb087834cbe249e49` |
| `exclusions.mts` | `9c9b29340f19d196d2af26734a22fe683ef828234a2389f61711a8cd0728757c` |
| compiled `ontology.json` (`@osdk/maker` 0.94.0) | `e2f999f0c2dd6f0a2df158084861342f14cc75580cd72d2684ab25fdb59cdf9e` |
