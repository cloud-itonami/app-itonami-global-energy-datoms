import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEnergySeriesRecord = defineObject({
  apiName: "EnergySeriesRecord",
  displayName: "Energy Series Record",
  pluralDisplayName: "Energy Series Records",
  description: "A single energy data series projected from an upstream source (e.g., OWID electricity, WorldBank WDI) into the common EDN contract.",
  primaryKeyPropertyApiName: "seriesId",
  titlePropertyApiName: "seriesId",
  implementsInterfaces: interfaceMapping,
  properties: {
    seriesId: str(),
    sourceName: str(),
    iso3Code: str(),
    year: int(),
    metricValue: dbl(),
    metricUnit: str(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceProvenanceEntry = defineObject({
  apiName: "SourceProvenanceEntry",
  displayName: "Source Provenance Entry",
  pluralDisplayName: "Source Provenance Entrys",
  description: "Tracks the origin of a data artifact including source repository, release tag, and record count.",
  primaryKeyPropertyApiName: "provenanceId",
  titlePropertyApiName: "provenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provenanceId: str(),
    sourceRepo: str(),
    releaseTag: str(),
    recordCount: int(),
    snapshotDate: ts(),
    licenseStatus: str(),
    seriesId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityReportEntry = defineObject({
  apiName: "QualityReportEntry",
  displayName: "Quality Report Entry",
  pluralDisplayName: "Quality Report Entrys",
  description: "Deterministic quality report per source covering ISO3 coverage, required provenance, and floor-value checks.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    sourceName: str(),
    iso3CoverageCount: int(),
    provenanceComplete: bool(),
    floorValueViolations: int(),
    reportTimestamp: ts(),
    provenanceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageRegistryEntry = defineObject({
  apiName: "CoverageRegistryEntry",
  displayName: "Coverage Registry Entry",
  pluralDisplayName: "Coverage Registry Entrys",
  description: "Per-source geographic, temporal, and metric coverage metadata with safe join keys for cross-repository linking.",
  primaryKeyPropertyApiName: "coverageId",
  titlePropertyApiName: "coverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coverageId: str(),
    sourceName: str(),
    geoCoverage: str(),
    yearRangeStart: int(),
    yearRangeEnd: int(),
    joinKey: str(),
    externalJoinCount: int(),
    provenanceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUpstreamDriftRecord = defineObject({
  apiName: "UpstreamDriftRecord",
  displayName: "Upstream Drift Record",
  pluralDisplayName: "Upstream Drift Records",
  description: "Tracks detected drift between pinned upstream source versions and current upstream state.",
  primaryKeyPropertyApiName: "driftId",
  titlePropertyApiName: "driftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    driftId: str(),
    sourceName: str(),
    pinnedSha: str(),
    currentSha: str(),
    driftDetected: bool(),
    detectionTimestamp: ts(),
    provenanceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYataVerseReceipt = defineObject({
  apiName: "YataVerseReceipt",
  displayName: "YataVerse Receipt",
  pluralDisplayName: "YataVerse Receipts",
  description: "Immutable receipt for a storage snapshot containing content-addressable identifiers for each EDN artifact.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "receiptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    snapshotDate: ts(),
    artifactPath: str(),
    contentHash: str(),
    verified: bool(),
    coverageId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSeriesHasProvenance = defineLink({
  apiName: "seriesHasProvenance",
  one: {
    object: objEnergySeriesRecord,
    metadata: {
      apiName: "provenanceEntries",
      displayName: "provenanceEntries",
      pluralDisplayName: "provenanceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceProvenanceEntry,
    metadata: {
      apiName: "seriesRecords",
      displayName: "seriesRecords",
      pluralDisplayName: "seriesRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "seriesId",
});

export const linkSourceHasQualityReport = defineLink({
  apiName: "sourceHasQualityReport",
  one: {
    object: objSourceProvenanceEntry,
    metadata: {
      apiName: "qualityReports",
      displayName: "qualityReports",
      pluralDisplayName: "qualityReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityReportEntry,
    metadata: {
      apiName: "provenanceEntries",
      displayName: "provenanceEntries",
      pluralDisplayName: "provenanceEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provenanceId",
});

export const linkSourceHasCoverageEntry = defineLink({
  apiName: "sourceHasCoverageEntry",
  one: {
    object: objSourceProvenanceEntry,
    metadata: {
      apiName: "coverageEntries",
      displayName: "coverageEntries",
      pluralDisplayName: "coverageEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageRegistryEntry,
    metadata: {
      apiName: "provenanceEntries",
      displayName: "provenanceEntries",
      pluralDisplayName: "provenanceEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provenanceId",
});

export const linkSourceHasDriftRecord = defineLink({
  apiName: "sourceHasDriftRecord",
  one: {
    object: objSourceProvenanceEntry,
    metadata: {
      apiName: "driftRecords",
      displayName: "driftRecords",
      pluralDisplayName: "driftRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUpstreamDriftRecord,
    metadata: {
      apiName: "provenanceEntries",
      displayName: "provenanceEntries",
      pluralDisplayName: "provenanceEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provenanceId",
});

export const linkSnapshotContainsReceipt = defineLink({
  apiName: "snapshotContainsReceipt",
  one: {
    object: objCoverageRegistryEntry,
    metadata: {
      apiName: "yataVerseReceipts",
      displayName: "yataVerseReceipts",
      pluralDisplayName: "yataVerseReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYataVerseReceipt,
    metadata: {
      apiName: "coverageEntries",
      displayName: "coverageEntries",
      pluralDisplayName: "coverageEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "coverageId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "globalEnergyDatomsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "globalEnergyDatomsGovernedRecords",
      displayName: "globalEnergyDatomsGovernedRecords",
      pluralDisplayName: "globalEnergyDatomsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergySeriesRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "globalEnergyDatomsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "globalEnergyDatomsDomainItems",
      displayName: "globalEnergyDatomsDomainItems",
      pluralDisplayName: "globalEnergyDatomsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergySeriesRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterEnergySeries = defineCreateObjectAction({
  objectType: objEnergySeriesRecord,
  apiName: "register-energy-series",
  displayName: "Register Energy Series",
  description: "Creates a new energy series record from an upstream data projection, validating ISO3 code and year range against the coverage registry.",
  status: "active",
  parameterConfiguration: {
    seriesId: reqStr(),
    sourceName: reqStr(),
    iso3Code: reqStr(),
    year: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSourceProvenance = defineCreateObjectAction({
  objectType: objSourceProvenanceEntry,
  apiName: "update-source-provenance",
  displayName: "Update Source Provenance",
  description: "Updates the provenance metadata for a data source including release tag, record count, and license status.",
  status: "active",
  parameterConfiguration: {
    provenanceId: reqStr(),
    sourceRepo: reqStr(),
    releaseTag: reqStr(),
    recordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagUpstreamDrift = defineCreateObjectAction({
  objectType: objUpstreamDriftRecord,
  apiName: "flag-upstream-drift",
  displayName: "Flag Upstream Drift",
  description: "Records a detected drift event between the pinned source SHA and the current upstream state.",
  status: "active",
  parameterConfiguration: {
    driftId: reqStr(),
    sourceName: reqStr(),
    pinnedSha: reqStr(),
    currentSha: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyQualityReport = defineCreateObjectAction({
  objectType: objQualityReportEntry,
  apiName: "verify-quality-report",
  displayName: "Verify Quality Report",
  description: "Marks a quality report entry as verified after automated checks pass for ISO3 coverage, provenance completeness, and floor-value compliance.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    sourceName: reqStr(),
    iso3CoverageCount: reqInt(),
    provenanceComplete: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealYataVerseReceipt = defineCreateObjectAction({
  objectType: objYataVerseReceipt,
  apiName: "seal-yata-verse-receipt",
  displayName: "Seal YataVerse Receipt",
  description: "Marks a storage snapshot receipt as verified and immutable, locking the content hash for audit purposes.",
  status: "active",
  parameterConfiguration: {
    receiptId: reqStr(),
    snapshotDate: reqTs(),
    artifactPath: reqStr(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
