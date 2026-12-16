export const REPO_FULL_NAME = "cloud-itonami/app-itonami-global-energy-datoms" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-global-energy-datoms-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.globalenergydatoms" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGlobalEnergyDatoms" as const;
export const ONTOLOGY_DISPLAY_NAME = "Global Energy Data Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for projecting global energy statistics from multiple upstream sources into a queryable common EDN contract with provenance, quality, and coverage tracking." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "globalEnergyDatomsToRepositoryAnchor",
    "fromObject": "EnergySeriesRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "globalEnergyDatomsToCanonicalParent",
    "fromObject": "EnergySeriesRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/global-energy-datoms-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EnergySeriesRecord": "seriesId",
  "SourceProvenanceEntry": "provenanceId",
  "QualityReportEntry": "reportId",
  "CoverageRegistryEntry": "coverageId",
  "UpstreamDriftRecord": "driftId",
  "YataVerseReceipt": "receiptId"
} as const;
export const ACTION_BINDINGS = {
  "register-energy-series": {
    "objectType": "EnergySeriesRecord",
    "primaryKey": "seriesId"
  },
  "update-source-provenance": {
    "objectType": "SourceProvenanceEntry",
    "primaryKey": "provenanceId"
  },
  "flag-upstream-drift": {
    "objectType": "UpstreamDriftRecord",
    "primaryKey": "driftId"
  },
  "verify-quality-report": {
    "objectType": "QualityReportEntry",
    "primaryKey": "reportId"
  },
  "seal-yata-verse-receipt": {
    "objectType": "YataVerseReceipt",
    "primaryKey": "receiptId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
