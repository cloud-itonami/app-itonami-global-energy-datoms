// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: coverage/attribute-crosswalk.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "coverage/attribute-crosswalk.edn",
  "sourceSha256": "fcf572f4df1e69fb777109cc1c366771d578a5db12114feda7c3acb7c029e348",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CoverageAttributeCrosswalkRecord",
  "CoverageAttributeCrosswalkCrosswalkRowsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":attribute/canonical",
    "keyKind": "keyword",
    "namespace": "attribute",
    "localName": "canonical",
    "osdkProperty": "attributeCanonical",
    "occurrences": 32
  },
  {
    "ednKey": ":attribute/domain",
    "keyKind": "keyword",
    "namespace": "attribute",
    "localName": "domain",
    "osdkProperty": "attributeDomain",
    "occurrences": 32
  },
  {
    "ednKey": ":attribute/spellings",
    "keyKind": "keyword",
    "namespace": "attribute",
    "localName": "spellings",
    "osdkProperty": "attributeSpellings",
    "occurrences": 32
  },
  {
    "ednKey": ":crosswalk/inputs",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "inputs",
    "osdkProperty": "crosswalkInputs",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/note",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "note",
    "osdkProperty": "crosswalkNote",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/rows",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "rows",
    "osdkProperty": "crosswalkRows",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/rows-sha256",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "rows-sha256",
    "osdkProperty": "crosswalkRowsSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/version",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "version",
    "osdkProperty": "crosswalkVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 35
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 3
  },
  {
    "ednKey": ":spelling",
    "keyKind": "keyword",
    "localName": "spelling",
    "osdkProperty": "spelling",
    "occurrences": 35
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CoverageAttributeCrosswalkRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#root",
      "crosswalkVersion": 1,
      "crosswalkNote": "One row per distinct attribute name used in schema/energy.edn, coverage/*.edn and the projection files under data/. The canonical name is this repository's own spelling; :attribute/spellings records every other spelling that means the same thing (coverage-local columns and the remote join keys referenced from coverage/registry.edn). File-format bookkeeping keys (:coverage/*, :source/* values, :join/* policy keys, :series/*, :quality/*, :build/*, :country-code-kinds/* envelope) are not data attributes and are out of scope. No third-party list or definition text is republished here: domains are one-line descriptions written for this map.",
      "crosswalkInputs": "[\"schema/energy.edn\",\"coverage/registry.edn\",\"coverage/country-code-kinds.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/provenance.edn\",\"data/quality-report.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]",
      "crosswalkRowsSha256": "f002cc9c93e2b9c53c564c5f5c3d341123b3d9681bdc7306ff13cdc4bf0885ed",
      "crosswalkRows": "[{\":attribute/canonical\":\":connectivity/internet-users-percent\",\":attribute/domain\":\"number: share of the population using the internet, percent\",\":attribute/spellings\":[{\":spelling\":\":connectivity/internet-users-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]},{\":attribute/canonical\":\":country/iso3\",\":attribute/domain\":\"code string: ISO 3166-1 alpha-3 where assigned, else a World Bank aggregate code (WLD, EUU, ARB, ...) or XKX; 279 distinct values, each classified in coverage/country-code-kinds.edn\",\":attribute/spellings\":[{\":spelling\":\":country/iso3\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]},{\":spelling\":\":code\",\":files\":[\"coverage/country-code-kinds.edn\"],\":note\":\"row column holding the same code string\"},{\":spelling\":\":jurisdiction/code\",\":files\":[\"coverage/registry.edn\"],\":note\":\"remote spelling: values live in the legislation repository projection; referenced here as :join/remote-key; national jurisdictions only\"},{\":spelling\":\":directory-name\",\":files\":[\"coverage/registry.edn\"],\":note\":\"remote spelling: upper-cased basename of data/gov/ directories in the states repository; referenced here as :join/remote-key\"}]},{\":attribute/canonical\":\":country/name\",\":attribute/domain\":\"full English name string of the country or aggregate economy (e.g. \\\"Japan\\\")\",\":attribute/spellings\":[{\":spelling\":\":country/name\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]},{\":attribute/canonical\":\":demography/population-total\",\":attribute/domain\":\"integer: mid-year total population headcount\",\":attribute/spellings\":[{\":spelling\":\":demography/population-total\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]},{\":attribute/canonical\":\":economy/gdp-per-capita-current-usd\",\":attribute/domain\":\"number: GDP per capita in current US dollars\",\":attribute/spellings\":[{\":spelling\":\":economy/gdp-per-capita-current-usd\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]},{\":attribute/canonical\":\":energy/year\",\":attribute/domain\":\"integer: Gregorian year the observation belongs to\",\":attribute/spellings\":[{\":spelling\":\":energy/year\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]},{\":attribute/canonical\":\":energy.access/electricity-percent\",\":attribute/domain\":\"number: share of the population with access to electricity, percent (UN SDG; single-year only)\",\":attribute/spellings\":[{\":spelling\":\":energy.access/electricity-percent\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/bioenergy-twh\",\":attribute/domain\":\"number: electricity generated from bioenergy, terawatt-hours (0 recorded explicitly)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/bioenergy-twh\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/coal-twh\",\":attribute/domain\":\"number: electricity generated from coal, terawatt-hours (0 recorded explicitly)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/coal-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/fossil-share-percent\",\":attribute/domain\":\"number: fossil share of electricity generation, percent\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/fossil-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/gas-twh\",\":attribute/domain\":\"number: electricity generated from gas, terawatt-hours (0 recorded explicitly)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/gas-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/generation-100m-kwh\",\":attribute/domain\":\"number: electricity generated in units of 100 million kWh (METI Japan row only)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/generation-100m-kwh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/hydropower-twh\",\":attribute/domain\":\"number: electricity generated from hydropower, terawatt-hours (0 recorded explicitly)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/hydropower-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/non-fossil-share-percent\",\":attribute/domain\":\"number: non-fossil share of electricity, percent (METI Japan row only)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/non-fossil-share-percent\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/nuclear-share-percent\",\":attribute/domain\":\"number: nuclear share of electricity generation, percent\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/nuclear-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/nuclear-twh\",\":attribute/domain\":\"number: electricity generated from nuclear, terawatt-hours (0 recorded explicitly)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/nuclear-twh\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/oil-twh\",\":attribute/domain\":\"number: electricity generated from oil, terawatt-hours (0 recorded explicitly)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/oil-twh\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/other-renewables-twh\",\":attribute/domain\":\"number: electricity generated from other renewables, terawatt-hours (0 recorded explicitly)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/other-renewables-twh\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/renewable-share-percent\",\":attribute/domain\":\"number: renewable share of electricity generation, percent\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/renewable-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/renewables-including-hydro-share-percent\",\":attribute/domain\":\"number: renewables including hydro share of electricity, percent (METI Japan row only)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/renewables-including-hydro-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/solar-twh\",\":attribute/domain\":\"number: electricity generated from solar, terawatt-hours (0 recorded explicitly)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/solar-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/thermal-excluding-biomass-share-percent\",\":attribute/domain\":\"number: thermal excluding biomass share of electricity, percent (METI Japan row only)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/thermal-excluding-biomass-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]},{\":attribute/canonical\":\":energy.electricity/wind-twh\",\":attribute/domain\":\"number: electricity generated from wind, terawatt-hours (0 recorded explicitly)\",\":attribute/spellings\":[{\":spelling\":\":energy.electricity/wind-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.final/consumption-pj\",\":attribute/domain\":\"number: total final energy consumption, petajoules (METI Japan row only)\",\":attribute/spellings\":[{\":spelling\":\":energy.final/consumption-pj\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]},{\":attribute/canonical\":\":energy.final/renewable-share-percent\",\":attribute/domain\":\"number: renewable share of final energy consumption, percent\",\":attribute/spellings\":[{\":spelling\":\":energy.final/renewable-share-percent\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]},{\":attribute/canonical\":\":energy.observation/id\",\":attribute/domain\":\"string: entity identity unique within its projection (e.g. \\\"worldbank-wdi-2022-AND\\\"); series projections use their own id prefixes so identities never collide across files\",\":attribute/spellings\":[{\":spelling\":\":energy.observation/id\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]},{\":attribute/canonical\":\":energy.observation/release\",\":attribute/domain\":\"string: retrieval or release timestamp of the snapshot the entity was built from\",\":attribute/spellings\":[{\":spelling\":\":energy.observation/release\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]},{\":attribute/canonical\":\":energy.observation/source\",\":attribute/domain\":\"keyword: which source projection the entity came from (:source/worldbank-wdi, :source/our-world-in-data, :source/jp-go-meti-enecho, :source/un-sdg, :source/worldbank-wdi-series, :source/our-world-in-data-series); also the per-row source column of coverage/country-code-kinds.edn\",\":attribute/spellings\":[{\":spelling\":\":energy.observation/source\",\":files\":[\"schema/energy.edn\",\"coverage/country-code-kinds.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]},{\":attribute/canonical\":\":geo/crosswalk-source\",\":attribute/domain\":\"keyword: which crosswalk supplied :geo/m49 on that entity; only :source/un-m49-overview occurs\",\":attribute/spellings\":[{\":spelling\":\":geo/crosswalk-source\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]},{\":attribute/canonical\":\":geo/m49\",\":attribute/domain\":\"string: UN M49 numeric area code, 3 characters (e.g. \\\"392\\\"); absent on aggregate and XKX entities that have no M49 row\",\":attribute/spellings\":[{\":spelling\":\":geo/m49\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"coverage/country-code-kinds.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]},{\":attribute/canonical\":\":health/life-expectancy-at-birth-years\",\":attribute/domain\":\"number: life expectancy at birth, years\",\":attribute/spellings\":[{\":spelling\":\":health/life-expectancy-at-birth-years\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]},{\":attribute/canonical\":\":in-m49-crosswalk?\",\":attribute/domain\":\"boolean, local to coverage/country-code-kinds.edn: true when :code has a row in the pinned UN M49 to ISO3 table\",\":attribute/spellings\":[{\":spelling\":\":in-m49-crosswalk?\",\":files\":[\"coverage/country-code-kinds.edn\"]}]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[0]",
      "attributeCanonical": ":connectivity/internet-users-percent",
      "attributeDomain": "number: share of the population using the internet, percent",
      "attributeSpellings": "[{\":spelling\":\":connectivity/internet-users-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[1]",
      "attributeCanonical": ":country/iso3",
      "attributeDomain": "code string: ISO 3166-1 alpha-3 where assigned, else a World Bank aggregate code (WLD, EUU, ARB, ...) or XKX; 279 distinct values, each classified in coverage/country-code-kinds.edn",
      "attributeSpellings": "[{\":spelling\":\":country/iso3\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]},{\":spelling\":\":code\",\":files\":[\"coverage/country-code-kinds.edn\"],\":note\":\"row column holding the same code string\"},{\":spelling\":\":jurisdiction/code\",\":files\":[\"coverage/registry.edn\"],\":note\":\"remote spelling: values live in the legislation repository projection; referenced here as :join/remote-key; national jurisdictions only\"},{\":spelling\":\":directory-name\",\":files\":[\"coverage/registry.edn\"],\":note\":\"remote spelling: upper-cased basename of data/gov/ directories in the states repository; referenced here as :join/remote-key\"}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[2]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[2]",
      "attributeCanonical": ":country/name",
      "attributeDomain": "full English name string of the country or aggregate economy (e.g. \"Japan\")",
      "attributeSpellings": "[{\":spelling\":\":country/name\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[3]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[3]",
      "attributeCanonical": ":demography/population-total",
      "attributeDomain": "integer: mid-year total population headcount",
      "attributeSpellings": "[{\":spelling\":\":demography/population-total\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[4]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[4]",
      "attributeCanonical": ":economy/gdp-per-capita-current-usd",
      "attributeDomain": "number: GDP per capita in current US dollars",
      "attributeSpellings": "[{\":spelling\":\":economy/gdp-per-capita-current-usd\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[5]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[5]",
      "attributeCanonical": ":energy/year",
      "attributeDomain": "integer: Gregorian year the observation belongs to",
      "attributeSpellings": "[{\":spelling\":\":energy/year\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[6]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[6]",
      "attributeCanonical": ":energy.access/electricity-percent",
      "attributeDomain": "number: share of the population with access to electricity, percent (UN SDG; single-year only)",
      "attributeSpellings": "[{\":spelling\":\":energy.access/electricity-percent\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[7]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[7]",
      "attributeCanonical": ":energy.electricity/bioenergy-twh",
      "attributeDomain": "number: electricity generated from bioenergy, terawatt-hours (0 recorded explicitly)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/bioenergy-twh\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[8]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[8]",
      "attributeCanonical": ":energy.electricity/coal-twh",
      "attributeDomain": "number: electricity generated from coal, terawatt-hours (0 recorded explicitly)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/coal-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[9]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[9]",
      "attributeCanonical": ":energy.electricity/fossil-share-percent",
      "attributeDomain": "number: fossil share of electricity generation, percent",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/fossil-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[10]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[10]",
      "attributeCanonical": ":energy.electricity/gas-twh",
      "attributeDomain": "number: electricity generated from gas, terawatt-hours (0 recorded explicitly)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/gas-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[11]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[11]",
      "attributeCanonical": ":energy.electricity/generation-100m-kwh",
      "attributeDomain": "number: electricity generated in units of 100 million kWh (METI Japan row only)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/generation-100m-kwh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[12]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[12]",
      "attributeCanonical": ":energy.electricity/hydropower-twh",
      "attributeDomain": "number: electricity generated from hydropower, terawatt-hours (0 recorded explicitly)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/hydropower-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[13]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[13]",
      "attributeCanonical": ":energy.electricity/non-fossil-share-percent",
      "attributeDomain": "number: non-fossil share of electricity, percent (METI Japan row only)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/non-fossil-share-percent\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[14]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[14]",
      "attributeCanonical": ":energy.electricity/nuclear-share-percent",
      "attributeDomain": "number: nuclear share of electricity generation, percent",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/nuclear-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[15]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[15]",
      "attributeCanonical": ":energy.electricity/nuclear-twh",
      "attributeDomain": "number: electricity generated from nuclear, terawatt-hours (0 recorded explicitly)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/nuclear-twh\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[16]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[16]",
      "attributeCanonical": ":energy.electricity/oil-twh",
      "attributeDomain": "number: electricity generated from oil, terawatt-hours (0 recorded explicitly)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/oil-twh\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[17]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[17]",
      "attributeCanonical": ":energy.electricity/other-renewables-twh",
      "attributeDomain": "number: electricity generated from other renewables, terawatt-hours (0 recorded explicitly)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/other-renewables-twh\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[18]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[18]",
      "attributeCanonical": ":energy.electricity/renewable-share-percent",
      "attributeDomain": "number: renewable share of electricity generation, percent",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/renewable-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[19]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[19]",
      "attributeCanonical": ":energy.electricity/renewables-including-hydro-share-percent",
      "attributeDomain": "number: renewables including hydro share of electricity, percent (METI Japan row only)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/renewables-including-hydro-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[20]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[20]",
      "attributeCanonical": ":energy.electricity/solar-twh",
      "attributeDomain": "number: electricity generated from solar, terawatt-hours (0 recorded explicitly)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/solar-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[21]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[21]",
      "attributeCanonical": ":energy.electricity/thermal-excluding-biomass-share-percent",
      "attributeDomain": "number: thermal excluding biomass share of electricity, percent (METI Japan row only)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/thermal-excluding-biomass-share-percent\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[22]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[22]",
      "attributeCanonical": ":energy.electricity/wind-twh",
      "attributeDomain": "number: electricity generated from wind, terawatt-hours (0 recorded explicitly)",
      "attributeSpellings": "[{\":spelling\":\":energy.electricity/wind-twh\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\",\"data/series/owid-electricity-1920-2025.quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[23]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[23]",
      "attributeCanonical": ":energy.final/consumption-pj",
      "attributeDomain": "number: total final energy consumption, petajoules (METI Japan row only)",
      "attributeSpellings": "[{\":spelling\":\":energy.final/consumption-pj\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[24]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[24]",
      "attributeCanonical": ":energy.final/renewable-share-percent",
      "attributeDomain": "number: renewable share of final energy consumption, percent",
      "attributeSpellings": "[{\":spelling\":\":energy.final/renewable-share-percent\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[25]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[25]",
      "attributeCanonical": ":energy.observation/id",
      "attributeDomain": "string: entity identity unique within its projection (e.g. \"worldbank-wdi-2022-AND\"); series projections use their own id prefixes so identities never collide across files",
      "attributeSpellings": "[{\":spelling\":\":energy.observation/id\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[26]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[26]",
      "attributeCanonical": ":energy.observation/release",
      "attributeDomain": "string: retrieval or release timestamp of the snapshot the entity was built from",
      "attributeSpellings": "[{\":spelling\":\":energy.observation/release\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[27]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[27]",
      "attributeCanonical": ":energy.observation/source",
      "attributeDomain": "keyword: which source projection the entity came from (:source/worldbank-wdi, :source/our-world-in-data, :source/jp-go-meti-enecho, :source/un-sdg, :source/worldbank-wdi-series, :source/our-world-in-data-series); also the per-row source column of coverage/country-code-kinds.edn",
      "attributeSpellings": "[{\":spelling\":\":energy.observation/source\",\":files\":[\"schema/energy.edn\",\"coverage/country-code-kinds.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\"data/series/owid-electricity-1920-2025.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[28]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[28]",
      "attributeCanonical": ":geo/crosswalk-source",
      "attributeDomain": "keyword: which crosswalk supplied :geo/m49 on that entity; only :source/un-m49-overview occurs",
      "attributeSpellings": "[{\":spelling\":\":geo/crosswalk-source\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[29]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[29]",
      "attributeCanonical": ":geo/m49",
      "attributeDomain": "string: UN M49 numeric area code, 3 characters (e.g. \"392\"); absent on aggregate and XKX entities that have no M49 row",
      "attributeSpellings": "[{\":spelling\":\":geo/m49\",\":files\":[\"schema/energy.edn\",\"coverage/registry.edn\",\"coverage/country-code-kinds.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[30]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[30]",
      "attributeCanonical": ":health/life-expectancy-at-birth-years",
      "attributeDomain": "number: life expectancy at birth, years",
      "attributeSpellings": "[{\":spelling\":\":health/life-expectancy-at-birth-years\",\":files\":[\"schema/energy.edn\",\"data/datascript-tx.edn\",\"data/global-energy.kotoba.edn\",\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\"data/series/quality-report.edn\"]}]"
    }
  },
  {
    "objectApiName": "CoverageAttributeCrosswalkCrosswalkRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[31]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/attribute-crosswalk.edn#:crosswalk/rows[31]",
      "attributeCanonical": ":in-m49-crosswalk?",
      "attributeDomain": "boolean, local to coverage/country-code-kinds.edn: true when :code has a row in the pinned UN M49 to ISO3 table",
      "attributeSpellings": "[{\":spelling\":\":in-m49-crosswalk?\",\":files\":[\"coverage/country-code-kinds.edn\"]}]"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "ns": "crosswalk",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "ns": "crosswalk",
          "name": "note"
        },
        "One row per distinct attribute name used in schema/energy.edn, coverage/*.edn and the projection files under data/. The canonical name is this repository's own spelling; :attribute/spellings records every other spelling that means the same thing (coverage-local columns and the remote join keys referenced from coverage/registry.edn). File-format bookkeeping keys (:coverage/*, :source/* values, :join/* policy keys, :series/*, :quality/*, :build/*, :country-code-kinds/* envelope) are not data attributes and are out of scope. No third-party list or definition text is republished here: domains are one-line descriptions written for this map."
      ],
      [
        {
          "$edn": "kw",
          "ns": "crosswalk",
          "name": "inputs"
        },
        {
          "$edn": "vec",
          "items": [
            "schema/energy.edn",
            "coverage/registry.edn",
            "coverage/country-code-kinds.edn",
            "data/datascript-tx.edn",
            "data/global-energy.kotoba.edn",
            "data/provenance.edn",
            "data/quality-report.edn",
            "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
            "data/series/worldbank-wdi-2000-2023.kotoba.edn",
            "data/series/quality-report.edn",
            "data/series/owid-electricity-1920-2025.datascript-tx.edn",
            "data/series/owid-electricity-1920-2025.kotoba.edn",
            "data/series/owid-electricity-1920-2025.quality-report.edn"
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "crosswalk",
          "name": "rows-sha256"
        },
        "f002cc9c93e2b9c53c564c5f5c3d341123b3d9681bdc7306ff13cdc4bf0885ed"
      ],
      [
        {
          "$edn": "kw",
          "ns": "crosswalk",
          "name": "rows"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "connectivity",
                    "name": "internet-users-percent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: share of the population using the internet, percent"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "connectivity",
                              "name": "internet-users-percent"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "code string: ISO 3166-1 alpha-3 where assigned, else a World Bank aggregate code (WLD, EUU, ARB, ...) or XKX; 279 distinct values, each classified in coverage/country-code-kinds.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "country",
                              "name": "iso3"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      },
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "name": "code"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "coverage/country-code-kinds.edn"
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "note"
                            },
                            "row column holding the same code string"
                          ]
                        ]
                      },
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "jurisdiction",
                              "name": "code"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "coverage/registry.edn"
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "note"
                            },
                            "remote spelling: values live in the legislation repository projection; referenced here as :join/remote-key; national jurisdictions only"
                          ]
                        ]
                      },
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "name": "directory-name"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "coverage/registry.edn"
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "note"
                            },
                            "remote spelling: upper-cased basename of data/gov/ directories in the states repository; referenced here as :join/remote-key"
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "full English name string of the country or aggregate economy (e.g. \"Japan\")"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "country",
                              "name": "name"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "demography",
                    "name": "population-total"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "integer: mid-year total population headcount"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "demography",
                              "name": "population-total"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "economy",
                    "name": "gdp-per-capita-current-usd"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: GDP per capita in current US dollars"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "economy",
                              "name": "gdp-per-capita-current-usd"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy",
                    "name": "year"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "integer: Gregorian year the observation belongs to"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy",
                              "name": "year"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.access",
                    "name": "electricity-percent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: share of the population with access to electricity, percent (UN SDG; single-year only)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.access",
                              "name": "electricity-percent"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "bioenergy-twh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated from bioenergy, terawatt-hours (0 recorded explicitly)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "bioenergy-twh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "coal-twh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated from coal, terawatt-hours (0 recorded explicitly)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "coal-twh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "fossil-share-percent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: fossil share of electricity generation, percent"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "fossil-share-percent"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "gas-twh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated from gas, terawatt-hours (0 recorded explicitly)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "gas-twh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "generation-100m-kwh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated in units of 100 million kWh (METI Japan row only)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "generation-100m-kwh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "hydropower-twh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated from hydropower, terawatt-hours (0 recorded explicitly)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "hydropower-twh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "non-fossil-share-percent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: non-fossil share of electricity, percent (METI Japan row only)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "non-fossil-share-percent"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "nuclear-share-percent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: nuclear share of electricity generation, percent"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "nuclear-share-percent"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "nuclear-twh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated from nuclear, terawatt-hours (0 recorded explicitly)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "nuclear-twh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "oil-twh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated from oil, terawatt-hours (0 recorded explicitly)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "oil-twh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "other-renewables-twh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated from other renewables, terawatt-hours (0 recorded explicitly)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "other-renewables-twh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "renewable-share-percent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: renewable share of electricity generation, percent"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "renewable-share-percent"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "renewables-including-hydro-share-percent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: renewables including hydro share of electricity, percent (METI Japan row only)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "renewables-including-hydro-share-percent"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "solar-twh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated from solar, terawatt-hours (0 recorded explicitly)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "solar-twh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "thermal-excluding-biomass-share-percent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: thermal excluding biomass share of electricity, percent (METI Japan row only)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "thermal-excluding-biomass-share-percent"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.electricity",
                    "name": "wind-twh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: electricity generated from wind, terawatt-hours (0 recorded explicitly)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "wind-twh"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.final",
                    "name": "consumption-pj"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: total final energy consumption, petajoules (METI Japan row only)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.final",
                              "name": "consumption-pj"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.final",
                    "name": "renewable-share-percent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: renewable share of final energy consumption, percent"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.final",
                              "name": "renewable-share-percent"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "id"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "string: entity identity unique within its projection (e.g. \"worldbank-wdi-2022-AND\"); series projections use their own id prefixes so identities never collide across files"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "id"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "release"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "string: retrieval or release timestamp of the snapshot the entity was built from"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "release"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "keyword: which source projection the entity came from (:source/worldbank-wdi, :source/our-world-in-data, :source/jp-go-meti-enecho, :source/un-sdg, :source/worldbank-wdi-series, :source/our-world-in-data-series); also the per-row source column of coverage/country-code-kinds.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "source"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/country-code-kinds.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/owid-electricity-1920-2025.datascript-tx.edn",
                                "data/series/owid-electricity-1920-2025.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "crosswalk-source"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "keyword: which crosswalk supplied :geo/m49 on that entity; only :source/un-m49-overview occurs"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "geo",
                              "name": "crosswalk-source"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "string: UN M49 numeric area code, 3 characters (e.g. \"392\"); absent on aggregate and XKX entities that have no M49 row"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "geo",
                              "name": "m49"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "coverage/registry.edn",
                                "coverage/country-code-kinds.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "ns": "health",
                    "name": "life-expectancy-at-birth-years"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "number: life expectancy at birth, years"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "ns": "health",
                              "name": "life-expectancy-at-birth-years"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "schema/energy.edn",
                                "data/datascript-tx.edn",
                                "data/global-energy.kotoba.edn",
                                "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
                                "data/series/worldbank-wdi-2000-2023.kotoba.edn",
                                "data/series/quality-report.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "canonical"
                  },
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "domain"
                  },
                  "boolean, local to coverage/country-code-kinds.edn: true when :code has a row in the pinned UN M49 to ISO3 table"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "attribute",
                    "name": "spellings"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "spelling"
                            },
                            {
                              "$edn": "kw",
                              "name": "in-m49-crosswalk?"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "files"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "coverage/country-code-kinds.edn"
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
