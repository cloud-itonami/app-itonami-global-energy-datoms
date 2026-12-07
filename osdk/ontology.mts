// Auto-generated Palantir OSDK (@osdk/maker) ontology for cloud-itonami/app-itonami-global-energy-datoms
// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655)
// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

export const ednArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indices",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "relativePath",
  properties: {
    artifactId: string,
    repoId: string,
    relativePath: string,
    sourceSha256: string,
    schemaKind: string,
    dualMaintenanceMode: string,
  },
});

// Source: storage/cid-manifest.edn (namespace: manifest)
export const objStorageCidManifestRecord = defineObject({
  apiName: "StorageCidManifestRecord",
  displayName: "StorageCidManifest Record",
  pluralDisplayName: "StorageCidManifest Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    manifestVersion: integer, // :manifest/version
    cid: string, // :cid
    files: string, // :files
  },
});

// Source: storage/cid-manifest.edn (namespace: :files)
export const objStorageCidManifestFilesItem = defineObject({
  apiName: "StorageCidManifestFilesItem",
  displayName: "StorageCidManifest :files Item",
  pluralDisplayName: "StorageCidManifest :files Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    path: string, // :path
    bytes: integer, // :bytes
    sha256: string, // :sha256
    cid: string, // :cid
  },
});

// Source: data/datascript-tx.edn (namespace: demography)
export const objDataDatascriptTxEntry = defineObject({
  apiName: "DataDatascriptTxEntry",
  displayName: "DataDatascriptTx Entry",
  pluralDisplayName: "DataDatascriptTx Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    demographyPopulationTotal: string, // :demography/population-total
    energyObservationRelease: string, // :energy.observation/release
    economyGdpPerCapitaCurrentUsd: double, // :economy/gdp-per-capita-current-usd
    energyObservationSource: string, // :energy.observation/source
    energyObservationId: string, // :energy.observation/id
    energyFinalRenewableSharePercent: string, // :energy.final/renewable-share-percent
    countryName: string, // :country/name
    energyYear: integer, // :energy/year
    connectivityInternetUsersPercent: string, // :connectivity/internet-users-percent
    countryIso3: string, // :country/iso3
    healthLifeExpectancyAtBirthYears: string, // :health/life-expectancy-at-birth-years
    energyElectricityRenewableSharePercent: string, // :energy.electricity/renewable-share-percent
    energyElectricityNuclearSharePercent: double, // :energy.electricity/nuclear-share-percent
    energyElectricityFossilSharePercent: string, // :energy.electricity/fossil-share-percent
    energyElectricityNuclearTwh: string, // :energy.electricity/nuclear-twh
    energyElectricityOilTwh: string, // :energy.electricity/oil-twh
    energyElectricitySolarTwh: string, // :energy.electricity/solar-twh
    energyElectricityOtherRenewablesTwh: string, // :energy.electricity/other-renewables-twh
    energyElectricityCoalTwh: string, // :energy.electricity/coal-twh
    energyElectricityWindTwh: string, // :energy.electricity/wind-twh
    energyElectricityGasTwh: string, // :energy.electricity/gas-twh
    energyElectricityHydropowerTwh: string, // :energy.electricity/hydropower-twh
    energyElectricityBioenergyTwh: string, // :energy.electricity/bioenergy-twh
    energyFinalConsumptionPj: integer, // :energy.final/consumption-pj
    energyElectricityThermalExcludingBiomassSharePercent: double, // :energy.electricity/thermal-excluding-biomass-share-percent
    energyElectricityRenewablesIncludingHydroSharePercent: double, // :energy.electricity/renewables-including-hydro-share-percent
    energyElectricityGeneration100mKwh: integer, // :energy.electricity/generation-100m-kwh
    energyElectricityNonFossilSharePercent: double, // :energy.electricity/non-fossil-share-percent
    energyAccessElectricityPercent: string, // :energy.access/electricity-percent
    geoCrosswalkSource: string, // :geo/crosswalk-source
    geoM49: string, // :geo/m49
  },
});

// Source: README.edn (namespace: README)
export const objReadmeRecord = defineObject({
  apiName: "ReadmeRecord",
  displayName: "Readme Record",
  pluralDisplayName: "Readme Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    repository: string, // :repository
    kind: string, // :kind
    storage: string, // :storage
    boundary: string, // :boundary
    migration: string, // :migration
  },
});

// Source: connections/actors.edn (namespace: connections)
export const objConnectionsActorsRecord = defineObject({
  apiName: "ConnectionsActorsRecord",
  displayName: "ConnectionsActors Record",
  pluralDisplayName: "ConnectionsActors Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    connectionsVersion: integer, // :connections/version
    connectionsConsumers: string, // :connections/consumers
    connectionsInvariant: string, // :connections/invariant
  },
});

// Source: connections/actors.edn (namespace: :connections/consumers)
export const objConnectionsActorsConnectionsConsumersItem = defineObject({
  apiName: "ConnectionsActorsConnectionsConsumersItem",
  displayName: "ConnectionsActors :connections/consumers Item",
  pluralDisplayName: "ConnectionsActors :connections/consumers Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    consumerId: string, // :consumer/id
    consumerKind: string, // :consumer/kind
    consumerUse: string, // :consumer/use
    consumerQuery: string, // :consumer/query
    consumerRequiredProvenance: string, // :consumer/required-provenance
  },
});

// Source: coverage/attribute-crosswalk.edn (namespace: crosswalk)
export const objCoverageAttributeCrosswalkRecord = defineObject({
  apiName: "CoverageAttributeCrosswalkRecord",
  displayName: "CoverageAttributeCrosswalk Record",
  pluralDisplayName: "CoverageAttributeCrosswalk Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    crosswalkVersion: integer, // :crosswalk/version
    crosswalkNote: string, // :crosswalk/note
    crosswalkInputs: string, // :crosswalk/inputs
    crosswalkRowsSha256: string, // :crosswalk/rows-sha256
    crosswalkRows: string, // :crosswalk/rows
  },
});

// Source: coverage/attribute-crosswalk.edn (namespace: :crosswalk/rows)
export const objCoverageAttributeCrosswalkCrosswalkRowsItem = defineObject({
  apiName: "CoverageAttributeCrosswalkCrosswalkRowsItem",
  displayName: "CoverageAttributeCrosswalk :crosswalk/rows Item",
  pluralDisplayName: "CoverageAttributeCrosswalk :crosswalk/rows Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    attributeCanonical: string, // :attribute/canonical
    attributeDomain: string, // :attribute/domain
    attributeSpellings: string, // :attribute/spellings
  },
});

// Source: coverage/country-code-kinds.edn (namespace: country-code-kinds)
export const objCoverageCountryCodeKindsRecord = defineObject({
  apiName: "CoverageCountryCodeKindsRecord",
  displayName: "CoverageCountryCodeKinds Record",
  pluralDisplayName: "CoverageCountryCodeKinds Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    countryCodeKindsCrosswalk: string, // :country-code-kinds/crosswalk
    countryCodeKindsCounts: string, // :country-code-kinds/counts
    countryCodeKindsRows: string, // :country-code-kinds/rows
  },
});

// Source: coverage/country-code-kinds.edn (namespace: :country-code-kinds/rows)
export const objCoverageCountryCodeKindsCountryCodeKindsRowsItem = defineObject({
  apiName: "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
  displayName: "CoverageCountryCodeKinds :country-code-kinds/rows Item",
  pluralDisplayName: "CoverageCountryCodeKinds :country-code-kinds/rows Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    code: string, // :code
    inM49Crosswalk: boolean, // :in-m49-crosswalk?
    geoM49: string, // :geo/m49
    energyObservationSource: string, // :energy.observation/source
  },
});

// Source: coverage/registry.edn (namespace: coverage)
export const objCoverageRegistryRecord = defineObject({
  apiName: "CoverageRegistryRecord",
  displayName: "CoverageRegistry Record",
  pluralDisplayName: "CoverageRegistry Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    coverageAsOf: string, // :coverage/as-of
    coverageSources: string, // :coverage/sources
    coverageJoinPolicy: string, // :coverage/join-policy
    coverageExternalJoins: string, // :coverage/external-joins
  },
});

// Source: coverage/registry.edn (namespace: :coverage/sources)
export const objCoverageRegistryCoverageSourcesItem = defineObject({
  apiName: "CoverageRegistryCoverageSourcesItem",
  displayName: "CoverageRegistry :coverage/sources Item",
  pluralDisplayName: "CoverageRegistry :coverage/sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    sourceId: string, // :source/id
    coverageGeography: string, // :coverage/geography
    coverageLatestYear: integer, // :coverage/latest-year
    coverageMetrics: string, // :coverage/metrics
    coverageLatestYears: string, // :coverage/latest-years
    coverageCountryObservations: integer, // :coverage/country-observations
    coverageGeographyKey: string, // :coverage/geography-key
    coverageRole: string, // :coverage/role
  },
});

// Source: coverage/registry.edn (namespace: :coverage/external-joins)
export const objCoverageRegistryCoverageExternalJoinsItem = defineObject({
  apiName: "CoverageRegistryCoverageExternalJoinsItem",
  displayName: "CoverageRegistry :coverage/external-joins Item",
  pluralDisplayName: "CoverageRegistry :coverage/external-joins Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    joinId: string, // :join/id
    joinRepository: string, // :join/repository
    joinFile: string, // :join/file
    joinLocalKey: string, // :join/local-key
    joinRemoteKey: string, // :join/remote-key
    joinRemoteFilter: string, // :join/remote-filter
    joinRule: string, // :join/rule
    joinLocalKeyCaveat: string, // :join/local-key-caveat
    joinMeasured: string, // :join/measured
    joinDirectory: string, // :join/directory
  },
});

// Source: data/global-energy.kotoba.edn (namespace: datom)
export const objDataGlobalEnergyKotobaRecord = defineObject({
  apiName: "DataGlobalEnergyKotobaRecord",
  displayName: "DataGlobalEnergyKotoba Record",
  pluralDisplayName: "DataGlobalEnergyKotoba Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    datomFormat: string, // :datom/format
    datomTx: integer, // :datom/tx
    datomRows: string, // :datom/rows
  },
});

// Source: data/provenance.edn (namespace: build)
export const objDataProvenanceRecord = defineObject({
  apiName: "DataProvenanceRecord",
  displayName: "DataProvenance Record",
  pluralDisplayName: "DataProvenance Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    buildAsOf: string, // :build/as-of
    sources: string, // :sources
    buildNote: string, // :build/note
  },
});

// Source: data/provenance.edn (namespace: :sources)
export const objDataProvenanceSourcesItem = defineObject({
  apiName: "DataProvenanceSourcesItem",
  displayName: "DataProvenance :sources Item",
  pluralDisplayName: "DataProvenance :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    sourceId: string, // :source/id
    sourceRepo: string, // :source/repo
    sourceEntities: integer, // :source/entities
    sourceYear: integer, // :source/year
    sourceRole: string, // :source/role
  },
});

// Source: data/quality-report.edn (namespace: quality)
export const objDataQualityReportRecord = defineObject({
  apiName: "DataQualityReportRecord",
  displayName: "DataQualityReport Record",
  pluralDisplayName: "DataQualityReport Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    qualityAsOf: string, // :quality/as-of
    qualityEntities: integer, // :quality/entities
    qualityObservations: integer, // :quality/observations
    qualityMissingRequiredProvenance: integer, // :quality/missing-required-provenance
    qualityUnSdgWithOfficialIso3: integer, // :quality/un-sdg-with-official-iso3
    qualitySources: string, // :quality/sources
    qualityThresholds: string, // :quality/thresholds
  },
});

// Source: data/series/owid-electricity-1920-2025.quality-report.edn (namespace: series)
export const objSeriesOwidElectricity19202025QualityReportRecord = defineObject({
  apiName: "SeriesOwidElectricity19202025QualityReportRecord",
  displayName: "SeriesOwidElectricity19202025QualityReport Record",
  pluralDisplayName: "SeriesOwidElectricity19202025QualityReport Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    seriesRepository: string, // :series/repository
    seriesRevision: string, // :series/revision
    seriesRelease: string, // :series/release
    seriesEntities: integer, // :series/entities
    seriesEconomies: integer, // :series/economies
    seriesYears: string, // :series/years
    seriesAttributes: string, // :series/attributes
    seriesEmptyEconomyYears: integer, // :series/empty-economy-years
  },
});

// Source: data/series/quality-report.edn (namespace: series)
export const objSeriesQualityReportRecord = defineObject({
  apiName: "SeriesQualityReportRecord",
  displayName: "SeriesQualityReport Record",
  pluralDisplayName: "SeriesQualityReport Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    seriesRepository: string, // :series/repository
    seriesRevision: string, // :series/revision
    seriesRelease: string, // :series/release
    seriesEntities: integer, // :series/entities
    seriesEconomies: integer, // :series/economies
    seriesYears: string, // :series/years
    seriesAttributes: string, // :series/attributes
    seriesEmptyEconomyYears: integer, // :series/empty-economy-years
  },
});

// Source: docs/upstream-drift/2026-11-21.edn (namespace: report)
export const objUpstreamDrift20261121Record = defineObject({
  apiName: "UpstreamDrift20261121Record",
  displayName: "UpstreamDrift20261121 Record",
  pluralDisplayName: "UpstreamDrift20261121 Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    reportId: string, // :report/id
    reportGeneratedAtUtc: string, // :report/generated-at-utc
    reportScript: string, // :report/script
    reportScriptSha256: string, // :report/script-sha256
    reportLockedSources: string, // :report/locked-sources
    reportRows: string, // :report/rows
  },
});

// Source: docs/upstream-drift/2026-11-21.edn (namespace: :report/locked-sources)
export const objUpstreamDrift20261121ReportLockedSourcesItem = defineObject({
  apiName: "UpstreamDrift20261121ReportLockedSourcesItem",
  displayName: "UpstreamDrift20261121 :report/locked-sources Item",
  pluralDisplayName: "UpstreamDrift20261121 :report/locked-sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    repository: string, // :repository
    revision: string, // :revision
  },
});

// Source: docs/upstream-drift/2026-11-21.edn (namespace: :report/rows)
export const objUpstreamDrift20261121ReportRowsItem = defineObject({
  apiName: "UpstreamDrift20261121ReportRowsItem",
  displayName: "UpstreamDrift20261121 :report/rows Item",
  pluralDisplayName: "UpstreamDrift20261121 :report/rows Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    status: string, // :status
    url: string, // :url
    label: string, // :label
    pinnedSha256: string, // :pinned-sha256
    failureDetail: string, // :failure-detail
    bytes: string, // :bytes
    requestedAtUtc: string, // :requested-at-utc
    observedSha256: string, // :observed-sha256
  },
});

// Source: maturity/scorecard.edn (namespace: maturity)
export const objMaturityScorecardRecord = defineObject({
  apiName: "MaturityScorecardRecord",
  displayName: "MaturityScorecard Record",
  pluralDisplayName: "MaturityScorecard Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    maturityAsOf: string, // :maturity/as-of
    maturityLevel: string, // :maturity/level
    maturityCriteria: string, // :maturity/criteria
  },
});

// Source: maturity/scorecard.edn (namespace: :maturity/criteria)
export const objMaturityScorecardMaturityCriteriaItem = defineObject({
  apiName: "MaturityScorecardMaturityCriteriaItem",
  displayName: "MaturityScorecard :maturity/criteria Item",
  pluralDisplayName: "MaturityScorecard :maturity/criteria Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    criterion: string, // :criterion
    status: string, // :status
    evidence: string, // :evidence
  },
});

// Source: queries/examples.edn (namespace: examples)
export const objQueriesExamplesRecord = defineObject({
  apiName: "QueriesExamplesRecord",
  displayName: "QueriesExamples Record",
  pluralDisplayName: "QueriesExamples Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    queries: string, // :queries
    usage: string, // :usage
  },
});

// Source: schema/energy.edn (namespace: connectivity)
export const objConnectivityRecord = defineObject({
  apiName: "ConnectivityRecord",
  displayName: "connectivity Record",
  pluralDisplayName: "connectivity Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    internetUsersPercent: string, // :connectivity/internet-users-percent
  },
});

// Source: schema/energy.edn (namespace: country)
export const objCountryRecord = defineObject({
  apiName: "CountryRecord",
  displayName: "country Record",
  pluralDisplayName: "country Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    iso3: string, // :country/iso3
    name: string, // :country/name
  },
});

// Source: schema/energy.edn (namespace: demography)
export const objDemographyRecord = defineObject({
  apiName: "DemographyRecord",
  displayName: "demography Record",
  pluralDisplayName: "demography Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    populationTotal: string, // :demography/population-total
  },
});

// Source: schema/energy.edn (namespace: economy)
export const objEconomyRecord = defineObject({
  apiName: "EconomyRecord",
  displayName: "economy Record",
  pluralDisplayName: "economy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    gdpPerCapitaCurrentUsd: string, // :economy/gdp-per-capita-current-usd
  },
});

// Source: schema/energy.edn (namespace: energy)
export const objEnergyRecord = defineObject({
  apiName: "EnergyRecord",
  displayName: "energy Record",
  pluralDisplayName: "energy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    year: string, // :energy/year
  },
});

// Source: schema/energy.edn (namespace: energy.access)
export const objEnergyAccessRecord = defineObject({
  apiName: "EnergyAccessRecord",
  displayName: "energy.access Record",
  pluralDisplayName: "energy.access Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    electricityPercent: string, // :energy.access/electricity-percent
  },
});

// Source: schema/energy.edn (namespace: energy.electricity)
export const objEnergyElectricityRecord = defineObject({
  apiName: "EnergyElectricityRecord",
  displayName: "energy.electricity Record",
  pluralDisplayName: "energy.electricity Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    renewableSharePercent: string, // :energy.electricity/renewable-share-percent
    fossilSharePercent: string, // :energy.electricity/fossil-share-percent
    nuclearSharePercent: string, // :energy.electricity/nuclear-share-percent
    solarTwh: string, // :energy.electricity/solar-twh
    windTwh: string, // :energy.electricity/wind-twh
    hydropowerTwh: string, // :energy.electricity/hydropower-twh
    nuclearTwh: string, // :energy.electricity/nuclear-twh
    coalTwh: string, // :energy.electricity/coal-twh
    gasTwh: string, // :energy.electricity/gas-twh
    oilTwh: string, // :energy.electricity/oil-twh
    bioenergyTwh: string, // :energy.electricity/bioenergy-twh
    otherRenewablesTwh: string, // :energy.electricity/other-renewables-twh
    generation100mKwh: string, // :energy.electricity/generation-100m-kwh
    thermalExcludingBiomassSharePercent: string, // :energy.electricity/thermal-excluding-biomass-share-percent
    nonFossilSharePercent: string, // :energy.electricity/non-fossil-share-percent
    renewablesIncludingHydroSharePercent: string, // :energy.electricity/renewables-including-hydro-share-percent
  },
});

// Source: schema/energy.edn (namespace: energy.final)
export const objEnergyFinalRecord = defineObject({
  apiName: "EnergyFinalRecord",
  displayName: "energy.final Record",
  pluralDisplayName: "energy.final Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    renewableSharePercent: string, // :energy.final/renewable-share-percent
    consumptionPj: string, // :energy.final/consumption-pj
  },
});

// Source: schema/energy.edn (namespace: energy.observation)
export const objEnergyObservationRecord = defineObject({
  apiName: "EnergyObservationRecord",
  displayName: "energy.observation Record",
  pluralDisplayName: "energy.observation Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :energy.observation/id
    source: string, // :energy.observation/source
    release: string, // :energy.observation/release
  },
});

// Source: schema/energy.edn (namespace: geo)
export const objGeoRecord = defineObject({
  apiName: "GeoRecord",
  displayName: "geo Record",
  pluralDisplayName: "geo Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    m49: string, // :geo/m49
    crosswalkSource: string, // :geo/crosswalk-source
  },
});

// Source: schema/energy.edn (namespace: health)
export const objHealthRecord = defineObject({
  apiName: "HealthRecord",
  displayName: "health Record",
  pluralDisplayName: "health Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    lifeExpectancyAtBirthYears: string, // :health/life-expectancy-at-birth-years
  },
});

// ── Directed Links (36) ─────────────────────────────────
export const link1 = defineLink({
  apiName: "artifact-to-storage-cid-manifest-record-1",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageCidManifestRecord" } },
  toMany: { object: objStorageCidManifestRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link2 = defineLink({
  apiName: "artifact-to-storage-cid-manifest-files-item-2",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageCidManifestFilesItem" } },
  toMany: { object: objStorageCidManifestFilesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link3 = defineLink({
  apiName: "artifact-to-data-datascript-tx-entry-3",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataDatascriptTxEntry" } },
  toMany: { object: objDataDatascriptTxEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link4 = defineLink({
  apiName: "artifact-to-readme-record-4",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsReadmeRecord" } },
  toMany: { object: objReadmeRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link5 = defineLink({
  apiName: "artifact-to-connections-actors-record-5",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsConnectionsActorsRecord" } },
  toMany: { object: objConnectionsActorsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link6 = defineLink({
  apiName: "artifact-to-connections-actors-connections-consumers-item-6",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsConnectionsActorsConnectionsConsumersItem" } },
  toMany: { object: objConnectionsActorsConnectionsConsumersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link7 = defineLink({
  apiName: "artifact-to-coverage-attribute-crosswalk-record-7",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageAttributeCrosswalkRecord" } },
  toMany: { object: objCoverageAttributeCrosswalkRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link8 = defineLink({
  apiName: "artifact-to-coverage-attribute-crosswalk-crosswalk-rows-item-8",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageAttributeCrosswalkCrosswalkRowsItem" } },
  toMany: { object: objCoverageAttributeCrosswalkCrosswalkRowsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link9 = defineLink({
  apiName: "artifact-to-coverage-country-code-kinds-record-9",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageCountryCodeKindsRecord" } },
  toMany: { object: objCoverageCountryCodeKindsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link10 = defineLink({
  apiName: "artifact-to-coverage-country-code-kinds-country-code-kinds-rows-item-10",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageCountryCodeKindsCountryCodeKindsRowsItem" } },
  toMany: { object: objCoverageCountryCodeKindsCountryCodeKindsRowsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link11 = defineLink({
  apiName: "artifact-to-coverage-registry-record-11",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageRegistryRecord" } },
  toMany: { object: objCoverageRegistryRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link12 = defineLink({
  apiName: "artifact-to-coverage-registry-coverage-sources-item-12",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageRegistryCoverageSourcesItem" } },
  toMany: { object: objCoverageRegistryCoverageSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link13 = defineLink({
  apiName: "artifact-to-coverage-registry-coverage-external-joins-item-13",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageRegistryCoverageExternalJoinsItem" } },
  toMany: { object: objCoverageRegistryCoverageExternalJoinsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link14 = defineLink({
  apiName: "artifact-to-data-global-energy-kotoba-record-14",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataGlobalEnergyKotobaRecord" } },
  toMany: { object: objDataGlobalEnergyKotobaRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link15 = defineLink({
  apiName: "artifact-to-data-provenance-record-15",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataProvenanceRecord" } },
  toMany: { object: objDataProvenanceRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link16 = defineLink({
  apiName: "artifact-to-data-provenance-sources-item-16",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataProvenanceSourcesItem" } },
  toMany: { object: objDataProvenanceSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link17 = defineLink({
  apiName: "artifact-to-data-quality-report-record-17",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataQualityReportRecord" } },
  toMany: { object: objDataQualityReportRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link18 = defineLink({
  apiName: "artifact-to-series-owid-electricity19202025-quality-report-record-18",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeriesOwidElectricity19202025QualityReportRecord" } },
  toMany: { object: objSeriesOwidElectricity19202025QualityReportRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link19 = defineLink({
  apiName: "artifact-to-series-quality-report-record-19",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeriesQualityReportRecord" } },
  toMany: { object: objSeriesQualityReportRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link20 = defineLink({
  apiName: "artifact-to-upstream-drift20261121-record-20",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsUpstreamDrift20261121Record" } },
  toMany: { object: objUpstreamDrift20261121Record, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link21 = defineLink({
  apiName: "artifact-to-upstream-drift20261121-report-locked-sources-item-21",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsUpstreamDrift20261121ReportLockedSourcesItem" } },
  toMany: { object: objUpstreamDrift20261121ReportLockedSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link22 = defineLink({
  apiName: "artifact-to-upstream-drift20261121-report-rows-item-22",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsUpstreamDrift20261121ReportRowsItem" } },
  toMany: { object: objUpstreamDrift20261121ReportRowsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link23 = defineLink({
  apiName: "artifact-to-maturity-scorecard-record-23",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMaturityScorecardRecord" } },
  toMany: { object: objMaturityScorecardRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link24 = defineLink({
  apiName: "artifact-to-maturity-scorecard-maturity-criteria-item-24",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMaturityScorecardMaturityCriteriaItem" } },
  toMany: { object: objMaturityScorecardMaturityCriteriaItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link25 = defineLink({
  apiName: "artifact-to-queries-examples-record-25",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsQueriesExamplesRecord" } },
  toMany: { object: objQueriesExamplesRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link26 = defineLink({
  apiName: "artifact-to-connectivity-record-26",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsConnectivityRecord" } },
  toMany: { object: objConnectivityRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link27 = defineLink({
  apiName: "artifact-to-country-record-27",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCountryRecord" } },
  toMany: { object: objCountryRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link28 = defineLink({
  apiName: "artifact-to-demography-record-28",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDemographyRecord" } },
  toMany: { object: objDemographyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link29 = defineLink({
  apiName: "artifact-to-economy-record-29",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEconomyRecord" } },
  toMany: { object: objEconomyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link30 = defineLink({
  apiName: "artifact-to-energy-record-30",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEnergyRecord" } },
  toMany: { object: objEnergyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link31 = defineLink({
  apiName: "artifact-to-energy-access-record-31",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEnergyAccessRecord" } },
  toMany: { object: objEnergyAccessRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link32 = defineLink({
  apiName: "artifact-to-energy-electricity-record-32",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEnergyElectricityRecord" } },
  toMany: { object: objEnergyElectricityRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link33 = defineLink({
  apiName: "artifact-to-energy-final-record-33",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEnergyFinalRecord" } },
  toMany: { object: objEnergyFinalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link34 = defineLink({
  apiName: "artifact-to-energy-observation-record-34",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEnergyObservationRecord" } },
  toMany: { object: objEnergyObservationRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link35 = defineLink({
  apiName: "artifact-to-geo-record-35",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsGeoRecord" } },
  toMany: { object: objGeoRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link36 = defineLink({
  apiName: "artifact-to-health-record-36",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsHealthRecord" } },
  toMany: { object: objHealthRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

// ── Typed OSDK Actions ─────────────────────────────────────────────
export const registerEdnArtifactIndex = defineCreateObjectAction({
  objectType: ednArtifactIndex,
  apiName: "register-edn-artifact-index",
  displayName: "Register EDN Artifact Index",
  primaryKeyOption: "userInput",
});
export const createStorageCidManifestRecord = defineCreateObjectAction({
  objectType: objStorageCidManifestRecord,
  apiName: "create-storage-cid-manifest-record",
  displayName: "Create StorageCidManifest Record",
  primaryKeyOption: "userInput",
});
export const modifyStorageCidManifestRecord = defineModifyObjectAction({
  objectType: objStorageCidManifestRecord,
  apiName: "modify-storage-cid-manifest-record",
  displayName: "Modify StorageCidManifest Record",
});
export const createStorageCidManifestFilesItem = defineCreateObjectAction({
  objectType: objStorageCidManifestFilesItem,
  apiName: "create-storage-cid-manifest-files-item",
  displayName: "Create StorageCidManifest :files Item",
  primaryKeyOption: "userInput",
});
export const modifyStorageCidManifestFilesItem = defineModifyObjectAction({
  objectType: objStorageCidManifestFilesItem,
  apiName: "modify-storage-cid-manifest-files-item",
  displayName: "Modify StorageCidManifest :files Item",
});
export const createDataDatascriptTxEntry = defineCreateObjectAction({
  objectType: objDataDatascriptTxEntry,
  apiName: "create-data-datascript-tx-entry",
  displayName: "Create DataDatascriptTx Entry",
  primaryKeyOption: "userInput",
});
export const modifyDataDatascriptTxEntry = defineModifyObjectAction({
  objectType: objDataDatascriptTxEntry,
  apiName: "modify-data-datascript-tx-entry",
  displayName: "Modify DataDatascriptTx Entry",
});
export const createReadmeRecord = defineCreateObjectAction({
  objectType: objReadmeRecord,
  apiName: "create-readme-record",
  displayName: "Create Readme Record",
  primaryKeyOption: "userInput",
});
export const modifyReadmeRecord = defineModifyObjectAction({
  objectType: objReadmeRecord,
  apiName: "modify-readme-record",
  displayName: "Modify Readme Record",
});
export const createConnectionsActorsRecord = defineCreateObjectAction({
  objectType: objConnectionsActorsRecord,
  apiName: "create-connections-actors-record",
  displayName: "Create ConnectionsActors Record",
  primaryKeyOption: "userInput",
});
export const modifyConnectionsActorsRecord = defineModifyObjectAction({
  objectType: objConnectionsActorsRecord,
  apiName: "modify-connections-actors-record",
  displayName: "Modify ConnectionsActors Record",
});
export const createConnectionsActorsConnectionsConsumersItem = defineCreateObjectAction({
  objectType: objConnectionsActorsConnectionsConsumersItem,
  apiName: "create-connections-actors-connections-consumers-item",
  displayName: "Create ConnectionsActors :connections/consumers Item",
  primaryKeyOption: "userInput",
});
export const modifyConnectionsActorsConnectionsConsumersItem = defineModifyObjectAction({
  objectType: objConnectionsActorsConnectionsConsumersItem,
  apiName: "modify-connections-actors-connections-consumers-item",
  displayName: "Modify ConnectionsActors :connections/consumers Item",
});
export const createCoverageAttributeCrosswalkRecord = defineCreateObjectAction({
  objectType: objCoverageAttributeCrosswalkRecord,
  apiName: "create-coverage-attribute-crosswalk-record",
  displayName: "Create CoverageAttributeCrosswalk Record",
  primaryKeyOption: "userInput",
});
export const modifyCoverageAttributeCrosswalkRecord = defineModifyObjectAction({
  objectType: objCoverageAttributeCrosswalkRecord,
  apiName: "modify-coverage-attribute-crosswalk-record",
  displayName: "Modify CoverageAttributeCrosswalk Record",
});
export const createCoverageAttributeCrosswalkCrosswalkRowsItem = defineCreateObjectAction({
  objectType: objCoverageAttributeCrosswalkCrosswalkRowsItem,
  apiName: "create-coverage-attribute-crosswalk-crosswalk-rows-item",
  displayName: "Create CoverageAttributeCrosswalk :crosswalk/rows Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageAttributeCrosswalkCrosswalkRowsItem = defineModifyObjectAction({
  objectType: objCoverageAttributeCrosswalkCrosswalkRowsItem,
  apiName: "modify-coverage-attribute-crosswalk-crosswalk-rows-item",
  displayName: "Modify CoverageAttributeCrosswalk :crosswalk/rows Item",
});
export const createCoverageCountryCodeKindsRecord = defineCreateObjectAction({
  objectType: objCoverageCountryCodeKindsRecord,
  apiName: "create-coverage-country-code-kinds-record",
  displayName: "Create CoverageCountryCodeKinds Record",
  primaryKeyOption: "userInput",
});
export const modifyCoverageCountryCodeKindsRecord = defineModifyObjectAction({
  objectType: objCoverageCountryCodeKindsRecord,
  apiName: "modify-coverage-country-code-kinds-record",
  displayName: "Modify CoverageCountryCodeKinds Record",
});
export const createCoverageCountryCodeKindsCountryCodeKindsRowsItem = defineCreateObjectAction({
  objectType: objCoverageCountryCodeKindsCountryCodeKindsRowsItem,
  apiName: "create-coverage-country-code-kinds-country-code-kinds-rows-item",
  displayName: "Create CoverageCountryCodeKinds :country-code-kinds/rows Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageCountryCodeKindsCountryCodeKindsRowsItem = defineModifyObjectAction({
  objectType: objCoverageCountryCodeKindsCountryCodeKindsRowsItem,
  apiName: "modify-coverage-country-code-kinds-country-code-kinds-rows-item",
  displayName: "Modify CoverageCountryCodeKinds :country-code-kinds/rows Item",
});
export const createCoverageRegistryRecord = defineCreateObjectAction({
  objectType: objCoverageRegistryRecord,
  apiName: "create-coverage-registry-record",
  displayName: "Create CoverageRegistry Record",
  primaryKeyOption: "userInput",
});
export const modifyCoverageRegistryRecord = defineModifyObjectAction({
  objectType: objCoverageRegistryRecord,
  apiName: "modify-coverage-registry-record",
  displayName: "Modify CoverageRegistry Record",
});
export const createCoverageRegistryCoverageSourcesItem = defineCreateObjectAction({
  objectType: objCoverageRegistryCoverageSourcesItem,
  apiName: "create-coverage-registry-coverage-sources-item",
  displayName: "Create CoverageRegistry :coverage/sources Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageRegistryCoverageSourcesItem = defineModifyObjectAction({
  objectType: objCoverageRegistryCoverageSourcesItem,
  apiName: "modify-coverage-registry-coverage-sources-item",
  displayName: "Modify CoverageRegistry :coverage/sources Item",
});
export const createCoverageRegistryCoverageExternalJoinsItem = defineCreateObjectAction({
  objectType: objCoverageRegistryCoverageExternalJoinsItem,
  apiName: "create-coverage-registry-coverage-external-joins-item",
  displayName: "Create CoverageRegistry :coverage/external-joins Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageRegistryCoverageExternalJoinsItem = defineModifyObjectAction({
  objectType: objCoverageRegistryCoverageExternalJoinsItem,
  apiName: "modify-coverage-registry-coverage-external-joins-item",
  displayName: "Modify CoverageRegistry :coverage/external-joins Item",
});
export const createDataGlobalEnergyKotobaRecord = defineCreateObjectAction({
  objectType: objDataGlobalEnergyKotobaRecord,
  apiName: "create-data-global-energy-kotoba-record",
  displayName: "Create DataGlobalEnergyKotoba Record",
  primaryKeyOption: "userInput",
});
export const modifyDataGlobalEnergyKotobaRecord = defineModifyObjectAction({
  objectType: objDataGlobalEnergyKotobaRecord,
  apiName: "modify-data-global-energy-kotoba-record",
  displayName: "Modify DataGlobalEnergyKotoba Record",
});
export const createDataProvenanceRecord = defineCreateObjectAction({
  objectType: objDataProvenanceRecord,
  apiName: "create-data-provenance-record",
  displayName: "Create DataProvenance Record",
  primaryKeyOption: "userInput",
});
export const modifyDataProvenanceRecord = defineModifyObjectAction({
  objectType: objDataProvenanceRecord,
  apiName: "modify-data-provenance-record",
  displayName: "Modify DataProvenance Record",
});
export const createDataProvenanceSourcesItem = defineCreateObjectAction({
  objectType: objDataProvenanceSourcesItem,
  apiName: "create-data-provenance-sources-item",
  displayName: "Create DataProvenance :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyDataProvenanceSourcesItem = defineModifyObjectAction({
  objectType: objDataProvenanceSourcesItem,
  apiName: "modify-data-provenance-sources-item",
  displayName: "Modify DataProvenance :sources Item",
});
export const createDataQualityReportRecord = defineCreateObjectAction({
  objectType: objDataQualityReportRecord,
  apiName: "create-data-quality-report-record",
  displayName: "Create DataQualityReport Record",
  primaryKeyOption: "userInput",
});
export const modifyDataQualityReportRecord = defineModifyObjectAction({
  objectType: objDataQualityReportRecord,
  apiName: "modify-data-quality-report-record",
  displayName: "Modify DataQualityReport Record",
});
export const createSeriesOwidElectricity19202025QualityReportRecord = defineCreateObjectAction({
  objectType: objSeriesOwidElectricity19202025QualityReportRecord,
  apiName: "create-series-owid-electricity19202025-quality-report-record",
  displayName: "Create SeriesOwidElectricity19202025QualityReport Record",
  primaryKeyOption: "userInput",
});
export const modifySeriesOwidElectricity19202025QualityReportRecord = defineModifyObjectAction({
  objectType: objSeriesOwidElectricity19202025QualityReportRecord,
  apiName: "modify-series-owid-electricity19202025-quality-report-record",
  displayName: "Modify SeriesOwidElectricity19202025QualityReport Record",
});
export const createSeriesQualityReportRecord = defineCreateObjectAction({
  objectType: objSeriesQualityReportRecord,
  apiName: "create-series-quality-report-record",
  displayName: "Create SeriesQualityReport Record",
  primaryKeyOption: "userInput",
});
export const modifySeriesQualityReportRecord = defineModifyObjectAction({
  objectType: objSeriesQualityReportRecord,
  apiName: "modify-series-quality-report-record",
  displayName: "Modify SeriesQualityReport Record",
});
export const createUpstreamDrift20261121Record = defineCreateObjectAction({
  objectType: objUpstreamDrift20261121Record,
  apiName: "create-upstream-drift20261121-record",
  displayName: "Create UpstreamDrift20261121 Record",
  primaryKeyOption: "userInput",
});
export const modifyUpstreamDrift20261121Record = defineModifyObjectAction({
  objectType: objUpstreamDrift20261121Record,
  apiName: "modify-upstream-drift20261121-record",
  displayName: "Modify UpstreamDrift20261121 Record",
});
export const createUpstreamDrift20261121ReportLockedSourcesItem = defineCreateObjectAction({
  objectType: objUpstreamDrift20261121ReportLockedSourcesItem,
  apiName: "create-upstream-drift20261121-report-locked-sources-item",
  displayName: "Create UpstreamDrift20261121 :report/locked-sources Item",
  primaryKeyOption: "userInput",
});
export const modifyUpstreamDrift20261121ReportLockedSourcesItem = defineModifyObjectAction({
  objectType: objUpstreamDrift20261121ReportLockedSourcesItem,
  apiName: "modify-upstream-drift20261121-report-locked-sources-item",
  displayName: "Modify UpstreamDrift20261121 :report/locked-sources Item",
});
export const createUpstreamDrift20261121ReportRowsItem = defineCreateObjectAction({
  objectType: objUpstreamDrift20261121ReportRowsItem,
  apiName: "create-upstream-drift20261121-report-rows-item",
  displayName: "Create UpstreamDrift20261121 :report/rows Item",
  primaryKeyOption: "userInput",
});
export const modifyUpstreamDrift20261121ReportRowsItem = defineModifyObjectAction({
  objectType: objUpstreamDrift20261121ReportRowsItem,
  apiName: "modify-upstream-drift20261121-report-rows-item",
  displayName: "Modify UpstreamDrift20261121 :report/rows Item",
});
export const createMaturityScorecardRecord = defineCreateObjectAction({
  objectType: objMaturityScorecardRecord,
  apiName: "create-maturity-scorecard-record",
  displayName: "Create MaturityScorecard Record",
  primaryKeyOption: "userInput",
});
export const modifyMaturityScorecardRecord = defineModifyObjectAction({
  objectType: objMaturityScorecardRecord,
  apiName: "modify-maturity-scorecard-record",
  displayName: "Modify MaturityScorecard Record",
});
export const createMaturityScorecardMaturityCriteriaItem = defineCreateObjectAction({
  objectType: objMaturityScorecardMaturityCriteriaItem,
  apiName: "create-maturity-scorecard-maturity-criteria-item",
  displayName: "Create MaturityScorecard :maturity/criteria Item",
  primaryKeyOption: "userInput",
});
export const modifyMaturityScorecardMaturityCriteriaItem = defineModifyObjectAction({
  objectType: objMaturityScorecardMaturityCriteriaItem,
  apiName: "modify-maturity-scorecard-maturity-criteria-item",
  displayName: "Modify MaturityScorecard :maturity/criteria Item",
});
export const createQueriesExamplesRecord = defineCreateObjectAction({
  objectType: objQueriesExamplesRecord,
  apiName: "create-queries-examples-record",
  displayName: "Create QueriesExamples Record",
  primaryKeyOption: "userInput",
});
export const modifyQueriesExamplesRecord = defineModifyObjectAction({
  objectType: objQueriesExamplesRecord,
  apiName: "modify-queries-examples-record",
  displayName: "Modify QueriesExamples Record",
});
export const createConnectivityRecord = defineCreateObjectAction({
  objectType: objConnectivityRecord,
  apiName: "create-connectivity-record",
  displayName: "Create connectivity Record",
  primaryKeyOption: "userInput",
});
export const modifyConnectivityRecord = defineModifyObjectAction({
  objectType: objConnectivityRecord,
  apiName: "modify-connectivity-record",
  displayName: "Modify connectivity Record",
});
export const createCountryRecord = defineCreateObjectAction({
  objectType: objCountryRecord,
  apiName: "create-country-record",
  displayName: "Create country Record",
  primaryKeyOption: "userInput",
});
export const modifyCountryRecord = defineModifyObjectAction({
  objectType: objCountryRecord,
  apiName: "modify-country-record",
  displayName: "Modify country Record",
});
export const createDemographyRecord = defineCreateObjectAction({
  objectType: objDemographyRecord,
  apiName: "create-demography-record",
  displayName: "Create demography Record",
  primaryKeyOption: "userInput",
});
export const modifyDemographyRecord = defineModifyObjectAction({
  objectType: objDemographyRecord,
  apiName: "modify-demography-record",
  displayName: "Modify demography Record",
});
export const createEconomyRecord = defineCreateObjectAction({
  objectType: objEconomyRecord,
  apiName: "create-economy-record",
  displayName: "Create economy Record",
  primaryKeyOption: "userInput",
});
export const modifyEconomyRecord = defineModifyObjectAction({
  objectType: objEconomyRecord,
  apiName: "modify-economy-record",
  displayName: "Modify economy Record",
});
export const createEnergyRecord = defineCreateObjectAction({
  objectType: objEnergyRecord,
  apiName: "create-energy-record",
  displayName: "Create energy Record",
  primaryKeyOption: "userInput",
});
export const modifyEnergyRecord = defineModifyObjectAction({
  objectType: objEnergyRecord,
  apiName: "modify-energy-record",
  displayName: "Modify energy Record",
});
export const createEnergyAccessRecord = defineCreateObjectAction({
  objectType: objEnergyAccessRecord,
  apiName: "create-energy-access-record",
  displayName: "Create energy.access Record",
  primaryKeyOption: "userInput",
});
export const modifyEnergyAccessRecord = defineModifyObjectAction({
  objectType: objEnergyAccessRecord,
  apiName: "modify-energy-access-record",
  displayName: "Modify energy.access Record",
});
export const createEnergyElectricityRecord = defineCreateObjectAction({
  objectType: objEnergyElectricityRecord,
  apiName: "create-energy-electricity-record",
  displayName: "Create energy.electricity Record",
  primaryKeyOption: "userInput",
});
export const modifyEnergyElectricityRecord = defineModifyObjectAction({
  objectType: objEnergyElectricityRecord,
  apiName: "modify-energy-electricity-record",
  displayName: "Modify energy.electricity Record",
});
export const createEnergyFinalRecord = defineCreateObjectAction({
  objectType: objEnergyFinalRecord,
  apiName: "create-energy-final-record",
  displayName: "Create energy.final Record",
  primaryKeyOption: "userInput",
});
export const modifyEnergyFinalRecord = defineModifyObjectAction({
  objectType: objEnergyFinalRecord,
  apiName: "modify-energy-final-record",
  displayName: "Modify energy.final Record",
});
export const createEnergyObservationRecord = defineCreateObjectAction({
  objectType: objEnergyObservationRecord,
  apiName: "create-energy-observation-record",
  displayName: "Create energy.observation Record",
  primaryKeyOption: "userInput",
});
export const modifyEnergyObservationRecord = defineModifyObjectAction({
  objectType: objEnergyObservationRecord,
  apiName: "modify-energy-observation-record",
  displayName: "Modify energy.observation Record",
});
export const createGeoRecord = defineCreateObjectAction({
  objectType: objGeoRecord,
  apiName: "create-geo-record",
  displayName: "Create geo Record",
  primaryKeyOption: "userInput",
});
export const modifyGeoRecord = defineModifyObjectAction({
  objectType: objGeoRecord,
  apiName: "modify-geo-record",
  displayName: "Modify geo Record",
});
export const createHealthRecord = defineCreateObjectAction({
  objectType: objHealthRecord,
  apiName: "create-health-record",
  displayName: "Create health Record",
  primaryKeyOption: "userInput",
});
export const modifyHealthRecord = defineModifyObjectAction({
  objectType: objHealthRecord,
  apiName: "modify-health-record",
  displayName: "Modify health Record",
});
