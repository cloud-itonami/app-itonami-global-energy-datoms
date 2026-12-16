<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-global-energy-datoms — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-global-energy-datoms-v1`
- **Display Name**: Global Energy Data Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `globalEnergyDatomsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `globalEnergyDatomsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EnergySeriesRecord` (PK: `seriesId`) — A single energy data series projected from an upstream source (e.g., OWID electricity, WorldBank WDI) into the common EDN contract.
- `SourceProvenanceEntry` (PK: `provenanceId`) — Tracks the origin of a data artifact including source repository, release tag, and record count.
- `QualityReportEntry` (PK: `reportId`) — Deterministic quality report per source covering ISO3 coverage, required provenance, and floor-value checks.
- `CoverageRegistryEntry` (PK: `coverageId`) — Per-source geographic, temporal, and metric coverage metadata with safe join keys for cross-repository linking.
- `UpstreamDriftRecord` (PK: `driftId`) — Tracks detected drift between pinned upstream source versions and current upstream state.
- `YataVerseReceipt` (PK: `receiptId`) — Immutable receipt for a storage snapshot containing content-addressable identifiers for each EDN artifact.
