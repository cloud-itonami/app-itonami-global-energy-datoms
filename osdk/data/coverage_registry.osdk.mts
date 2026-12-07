// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: coverage/registry.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "coverage/registry.edn",
  "sourceSha256": "ce5310017957dfa48f19ea169f5c3eab44d37c61fb769053f45c293fa0f38d03",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CoverageRegistryRecord",
  "CoverageRegistryCoverageSourcesItem",
  "CoverageRegistryCoverageExternalJoinsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":connectivity/internet-users-percent",
    "keyKind": "keyword",
    "namespace": "connectivity",
    "localName": "internet-users-percent",
    "osdkProperty": "connectivityInternetUsersPercent",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/as-of",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "as-of",
    "osdkProperty": "coverageAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/country-observations",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "country-observations",
    "osdkProperty": "coverageCountryObservations",
    "occurrences": 4
  },
  {
    "ednKey": ":coverage/external-joins",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "external-joins",
    "osdkProperty": "coverageExternalJoins",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/geography",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "geography",
    "osdkProperty": "coverageGeography",
    "occurrences": 5
  },
  {
    "ednKey": ":coverage/geography-key",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "geography-key",
    "osdkProperty": "coverageGeographyKey",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/join-policy",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "join-policy",
    "osdkProperty": "coverageJoinPolicy",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/latest-year",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "latest-year",
    "osdkProperty": "coverageLatestYear",
    "occurrences": 3
  },
  {
    "ednKey": ":coverage/latest-years",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "latest-years",
    "osdkProperty": "coverageLatestYears",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/metrics",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "metrics",
    "osdkProperty": "coverageMetrics",
    "occurrences": 4
  },
  {
    "ednKey": ":coverage/role",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "role",
    "osdkProperty": "coverageRole",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/sources",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "sources",
    "osdkProperty": "coverageSources",
    "occurrences": 1
  },
  {
    "ednKey": ":demography/population-total",
    "keyKind": "keyword",
    "namespace": "demography",
    "localName": "population-total",
    "osdkProperty": "demographyPopulationTotal",
    "occurrences": 1
  },
  {
    "ednKey": ":economy/gdp-per-capita-current-usd",
    "keyKind": "keyword",
    "namespace": "economy",
    "localName": "gdp-per-capita-current-usd",
    "osdkProperty": "economyGdpPerCapitaCurrentUsd",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/fossil-share-percent",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "fossil-share-percent",
    "osdkProperty": "energyElectricityFossilSharePercent",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/nuclear-share-percent",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "nuclear-share-percent",
    "osdkProperty": "energyElectricityNuclearSharePercent",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/renewable-share-percent",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "renewable-share-percent",
    "osdkProperty": "energyElectricityRenewableSharePercent",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.final/renewable-share-percent",
    "keyKind": "keyword",
    "namespace": "energy.final",
    "localName": "renewable-share-percent",
    "osdkProperty": "energyFinalRenewableSharePercent",
    "occurrences": 1
  },
  {
    "ednKey": ":health/life-expectancy-at-birth-years",
    "keyKind": "keyword",
    "namespace": "health",
    "localName": "life-expectancy-at-birth-years",
    "osdkProperty": "healthLifeExpectancyAtBirthYears",
    "occurrences": 1
  },
  {
    "ednKey": ":iso3",
    "keyKind": "keyword",
    "localName": "iso3",
    "osdkProperty": "iso3",
    "occurrences": 1
  },
  {
    "ednKey": ":join/directory",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "directory",
    "osdkProperty": "joinDirectory",
    "occurrences": 1
  },
  {
    "ednKey": ":join/file",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "file",
    "osdkProperty": "joinFile",
    "occurrences": 1
  },
  {
    "ednKey": ":join/id",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "id",
    "osdkProperty": "joinId",
    "occurrences": 2
  },
  {
    "ednKey": ":join/local-key",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "local-key",
    "osdkProperty": "joinLocalKey",
    "occurrences": 2
  },
  {
    "ednKey": ":join/local-key-caveat",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "local-key-caveat",
    "osdkProperty": "joinLocalKeyCaveat",
    "occurrences": 2
  },
  {
    "ednKey": ":join/measured",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "measured",
    "osdkProperty": "joinMeasured",
    "occurrences": 2
  },
  {
    "ednKey": ":join/remote-filter",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "remote-filter",
    "osdkProperty": "joinRemoteFilter",
    "occurrences": 1
  },
  {
    "ednKey": ":join/remote-key",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "remote-key",
    "osdkProperty": "joinRemoteKey",
    "occurrences": 2
  },
  {
    "ednKey": ":join/repository",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "repository",
    "osdkProperty": "joinRepository",
    "occurrences": 2
  },
  {
    "ednKey": ":join/rule",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "rule",
    "osdkProperty": "joinRule",
    "occurrences": 2
  },
  {
    "ednKey": ":jurisdiction/kind",
    "keyKind": "keyword",
    "namespace": "jurisdiction",
    "localName": "kind",
    "osdkProperty": "jurisdictionKind",
    "occurrences": 1
  },
  {
    "ednKey": ":local-distinct",
    "keyKind": "keyword",
    "localName": "local-distinct",
    "osdkProperty": "localDistinct",
    "occurrences": 2
  },
  {
    "ednKey": ":local-unmatched",
    "keyKind": "keyword",
    "localName": "local-unmatched",
    "osdkProperty": "localUnmatched",
    "occurrences": 2
  },
  {
    "ednKey": ":m49",
    "keyKind": "keyword",
    "localName": "m49",
    "osdkProperty": "m49",
    "occurrences": 1
  },
  {
    "ednKey": ":matched",
    "keyKind": "keyword",
    "localName": "matched",
    "osdkProperty": "matched",
    "occurrences": 2
  },
  {
    "ednKey": ":remote-directories",
    "keyKind": "keyword",
    "localName": "remote-directories",
    "osdkProperty": "remoteDirectories",
    "occurrences": 1
  },
  {
    "ednKey": ":remote-jurisdictions",
    "keyKind": "keyword",
    "localName": "remote-jurisdictions",
    "osdkProperty": "remoteJurisdictions",
    "occurrences": 1
  },
  {
    "ednKey": ":remote-national",
    "keyKind": "keyword",
    "localName": "remote-national",
    "osdkProperty": "remoteNational",
    "occurrences": 1
  },
  {
    "ednKey": ":remote-national-unmatched",
    "keyKind": "keyword",
    "localName": "remote-national-unmatched",
    "osdkProperty": "remoteNationalUnmatched",
    "occurrences": 1
  },
  {
    "ednKey": ":remote-not-national",
    "keyKind": "keyword",
    "localName": "remote-not-national",
    "osdkProperty": "remoteNotNational",
    "occurrences": 1
  },
  {
    "ednKey": ":remote-not-three-letter",
    "keyKind": "keyword",
    "localName": "remote-not-three-letter",
    "osdkProperty": "remoteNotThreeLetter",
    "occurrences": 1
  },
  {
    "ednKey": ":remote-unmatched",
    "keyKind": "keyword",
    "localName": "remote-unmatched",
    "osdkProperty": "remoteUnmatched",
    "occurrences": 1
  },
  {
    "ednKey": ":rule",
    "keyKind": "keyword",
    "localName": "rule",
    "osdkProperty": "rule",
    "occurrences": 1
  },
  {
    "ednKey": ":source/id",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "id",
    "osdkProperty": "sourceId",
    "occurrences": 5
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CoverageRegistryRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#root",
      "coverageAsOf": "2026-07-10",
      "coverageSources": "[{\":source/id\":\":source/jp-go-meti-enecho\",\":coverage/geography\":\":japan\",\":coverage/latest-year\":2024,\":coverage/metrics\":[\":energy.final/consumption-pj\",\":energy.electricity/generation-100m-kwh\",\":energy.electricity/non-fossil-share-percent\"]},{\":source/id\":\":source/worldbank-wdi\",\":coverage/geography\":\":global\",\":coverage/latest-years\":{\":energy.electricity/renewable-share-percent\":2021,\":energy.electricity/fossil-share-percent\":2022,\":energy.electricity/nuclear-share-percent\":2022,\":energy.final/renewable-share-percent\":2022,\":demography/population-total\":2022,\":economy/gdp-per-capita-current-usd\":2022,\":health/life-expectancy-at-birth-years\":2022,\":connectivity/internet-users-percent\":2022},\":coverage/country-observations\":500},{\":source/id\":\":source/our-world-in-data\",\":coverage/geography\":\":global\",\":coverage/latest-year\":2024,\":coverage/country-observations\":190,\":coverage/metrics\":[\":energy.electricity/solar-twh\",\":energy.electricity/wind-twh\",\":energy.electricity/hydropower-twh\",\":energy.electricity/coal-twh\",\":energy.electricity/gas-twh\"]},{\":source/id\":\":source/un-sdg\",\":coverage/geography\":\":global\",\":coverage/latest-year\":2022,\":coverage/country-observations\":274,\":coverage/metrics\":[\":energy.access/electricity-percent\",\":energy.final/renewable-share-percent\"],\":coverage/geography-key\":\":geo/m49\"},{\":source/id\":\":source/un-m49-overview\",\":coverage/geography\":\":global\",\":coverage/country-observations\":248,\":coverage/metrics\":[\":geo/m49\",\":country/iso3\"],\":coverage/role\":\":official-crosswalk\"}]",
      "coverageJoinPolicy": "{\":iso3\":[\":source/worldbank-wdi\",\":source/our-world-in-data\",\":source/jp-go-meti-enecho\",\":source/un-sdg\"],\":m49\":[\":source/un-sdg\"],\":rule\":\"UN SDGのM49を、同じUN Statistics Divisionの固定済みM49→ISO3対応表でのみ機械的に結合する。名称文字列からの推定結合は行わない。\"}",
      "coverageExternalJoins": "[{\":join/id\":\":join/legislation-jurisdictions\",\":join/repository\":\"cloud-itonami/app-itonami-global-legislation-datoms\",\":join/file\":\"data/datascript-tx.edn\",\":join/local-key\":\":country/iso3\",\":join/remote-key\":\":jurisdiction/code\",\":join/remote-filter\":{\":jurisdiction/kind\":\":national\"},\":join/rule\":\"コード文字列の完全一致だけで結合する。名称や別表記からの推定結合は行わない（法令の EU とこちらの EUU は結合しない）。\",\":join/local-key-caveat\":\":country/iso3 は ISO 3166-1 alpha-3 だけではない。World Bank の集計コード（WLD・EUU・ARB など）と XKX を含む。結合相手の無い値は :local-unmatched に数える。\",\":join/measured\":{\":remote-jurisdictions\":198,\":remote-national\":189,\":matched\":189,\":remote-national-unmatched\":[],\":remote-not-national\":[\"ACHPR\",\"COE\",\"EU\",\"IACHR\",\"ICC\",\"ICJ\",\"ITLOS\",\"UN\",\"WTOAB\"],\":local-distinct\":279,\":local-unmatched\":90}},{\":join/id\":\":join/states-country-directories\",\":join/repository\":\"network-awai/app-itonami-states\",\":join/directory\":\"data/gov\",\":join/local-key\":\":country/iso3\",\":join/remote-key\":\":directory-name\",\":join/rule\":\"ディレクトリ名を大文字化した文字列との完全一致だけで結合する。名称や別表記からの推定結合は行わない（remote の ARU は local の ABW と結合しない。EU・XKX の別名主張もしない）。\",\":join/local-key-caveat\":\":country/iso3 は ISO 3166-1 alpha-3 だけではない。World Bank の集計コード（WLD・EUU・ARB など）と XKX を含む。結合相手の無い値は :local-unmatched に数える。\",\":join/measured\":{\":remote-directories\":203,\":remote-not-three-letter\":[\"0\",\"INTL\"],\":matched\":200,\":remote-unmatched\":[\"0\",\"ARU\",\"INTL\"],\":local-distinct\":279,\":local-unmatched\":79}}]"
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[0]",
      "sourceId": ":source/jp-go-meti-enecho",
      "coverageGeography": ":japan",
      "coverageLatestYear": 2024,
      "coverageMetrics": "[\":energy.final/consumption-pj\",\":energy.electricity/generation-100m-kwh\",\":energy.electricity/non-fossil-share-percent\"]",
      "coverageLatestYears": "",
      "coverageCountryObservations": 0,
      "coverageGeographyKey": "",
      "coverageRole": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[1]",
      "sourceId": ":source/worldbank-wdi",
      "coverageGeography": ":global",
      "coverageLatestYear": 0,
      "coverageMetrics": "",
      "coverageLatestYears": "{\":energy.electricity/renewable-share-percent\":2021,\":energy.electricity/fossil-share-percent\":2022,\":energy.electricity/nuclear-share-percent\":2022,\":energy.final/renewable-share-percent\":2022,\":demography/population-total\":2022,\":economy/gdp-per-capita-current-usd\":2022,\":health/life-expectancy-at-birth-years\":2022,\":connectivity/internet-users-percent\":2022}",
      "coverageCountryObservations": 500,
      "coverageGeographyKey": "",
      "coverageRole": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[2]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[2]",
      "sourceId": ":source/our-world-in-data",
      "coverageGeography": ":global",
      "coverageLatestYear": 2024,
      "coverageMetrics": "[\":energy.electricity/solar-twh\",\":energy.electricity/wind-twh\",\":energy.electricity/hydropower-twh\",\":energy.electricity/coal-twh\",\":energy.electricity/gas-twh\"]",
      "coverageLatestYears": "",
      "coverageCountryObservations": 190,
      "coverageGeographyKey": "",
      "coverageRole": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[3]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[3]",
      "sourceId": ":source/un-sdg",
      "coverageGeography": ":global",
      "coverageLatestYear": 2022,
      "coverageMetrics": "[\":energy.access/electricity-percent\",\":energy.final/renewable-share-percent\"]",
      "coverageLatestYears": "",
      "coverageCountryObservations": 274,
      "coverageGeographyKey": ":geo/m49",
      "coverageRole": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[4]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/sources[4]",
      "sourceId": ":source/un-m49-overview",
      "coverageGeography": ":global",
      "coverageLatestYear": 0,
      "coverageMetrics": "[\":geo/m49\",\":country/iso3\"]",
      "coverageLatestYears": "",
      "coverageCountryObservations": 248,
      "coverageGeographyKey": "",
      "coverageRole": ":official-crosswalk"
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageExternalJoinsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/external-joins[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/external-joins[0]",
      "joinId": ":join/legislation-jurisdictions",
      "joinRepository": "cloud-itonami/app-itonami-global-legislation-datoms",
      "joinFile": "data/datascript-tx.edn",
      "joinLocalKey": ":country/iso3",
      "joinRemoteKey": ":jurisdiction/code",
      "joinRemoteFilter": "{\":jurisdiction/kind\":\":national\"}",
      "joinRule": "コード文字列の完全一致だけで結合する。名称や別表記からの推定結合は行わない（法令の EU とこちらの EUU は結合しない）。",
      "joinLocalKeyCaveat": ":country/iso3 は ISO 3166-1 alpha-3 だけではない。World Bank の集計コード（WLD・EUU・ARB など）と XKX を含む。結合相手の無い値は :local-unmatched に数える。",
      "joinMeasured": "{\":remote-jurisdictions\":198,\":remote-national\":189,\":matched\":189,\":remote-national-unmatched\":[],\":remote-not-national\":[\"ACHPR\",\"COE\",\"EU\",\"IACHR\",\"ICC\",\"ICJ\",\"ITLOS\",\"UN\",\"WTOAB\"],\":local-distinct\":279,\":local-unmatched\":90}",
      "joinDirectory": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageExternalJoinsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/external-joins[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/registry.edn#:coverage/external-joins[1]",
      "joinId": ":join/states-country-directories",
      "joinRepository": "network-awai/app-itonami-states",
      "joinFile": "",
      "joinLocalKey": ":country/iso3",
      "joinRemoteKey": ":directory-name",
      "joinRemoteFilter": "",
      "joinRule": "ディレクトリ名を大文字化した文字列との完全一致だけで結合する。名称や別表記からの推定結合は行わない（remote の ARU は local の ABW と結合しない。EU・XKX の別名主張もしない）。",
      "joinLocalKeyCaveat": ":country/iso3 は ISO 3166-1 alpha-3 だけではない。World Bank の集計コード（WLD・EUU・ARB など）と XKX を含む。結合相手の無い値は :local-unmatched に数える。",
      "joinMeasured": "{\":remote-directories\":203,\":remote-not-three-letter\":[\"0\",\"INTL\"],\":matched\":200,\":remote-unmatched\":[\"0\",\"ARU\",\"INTL\"],\":local-distinct\":279,\":local-unmatched\":79}",
      "joinDirectory": "data/gov"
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
          "ns": "coverage",
          "name": "as-of"
        },
        "2026-07-10"
      ],
      [
        {
          "$edn": "kw",
          "ns": "coverage",
          "name": "sources"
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
                    "ns": "source",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "jp-go-meti-enecho"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "geography"
                  },
                  {
                    "$edn": "kw",
                    "name": "japan"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "latest-year"
                  },
                  2024
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "metrics"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "energy.final",
                        "name": "consumption-pj"
                      },
                      {
                        "$edn": "kw",
                        "ns": "energy.electricity",
                        "name": "generation-100m-kwh"
                      },
                      {
                        "$edn": "kw",
                        "ns": "energy.electricity",
                        "name": "non-fossil-share-percent"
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
                    "ns": "source",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "worldbank-wdi"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "geography"
                  },
                  {
                    "$edn": "kw",
                    "name": "global"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "latest-years"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "ns": "energy.electricity",
                          "name": "renewable-share-percent"
                        },
                        2021
                      ],
                      [
                        {
                          "$edn": "kw",
                          "ns": "energy.electricity",
                          "name": "fossil-share-percent"
                        },
                        2022
                      ],
                      [
                        {
                          "$edn": "kw",
                          "ns": "energy.electricity",
                          "name": "nuclear-share-percent"
                        },
                        2022
                      ],
                      [
                        {
                          "$edn": "kw",
                          "ns": "energy.final",
                          "name": "renewable-share-percent"
                        },
                        2022
                      ],
                      [
                        {
                          "$edn": "kw",
                          "ns": "demography",
                          "name": "population-total"
                        },
                        2022
                      ],
                      [
                        {
                          "$edn": "kw",
                          "ns": "economy",
                          "name": "gdp-per-capita-current-usd"
                        },
                        2022
                      ],
                      [
                        {
                          "$edn": "kw",
                          "ns": "health",
                          "name": "life-expectancy-at-birth-years"
                        },
                        2022
                      ],
                      [
                        {
                          "$edn": "kw",
                          "ns": "connectivity",
                          "name": "internet-users-percent"
                        },
                        2022
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "country-observations"
                  },
                  500
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "our-world-in-data"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "geography"
                  },
                  {
                    "$edn": "kw",
                    "name": "global"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "latest-year"
                  },
                  2024
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "country-observations"
                  },
                  190
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "metrics"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "energy.electricity",
                        "name": "solar-twh"
                      },
                      {
                        "$edn": "kw",
                        "ns": "energy.electricity",
                        "name": "wind-twh"
                      },
                      {
                        "$edn": "kw",
                        "ns": "energy.electricity",
                        "name": "hydropower-twh"
                      },
                      {
                        "$edn": "kw",
                        "ns": "energy.electricity",
                        "name": "coal-twh"
                      },
                      {
                        "$edn": "kw",
                        "ns": "energy.electricity",
                        "name": "gas-twh"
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
                    "ns": "source",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "un-sdg"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "geography"
                  },
                  {
                    "$edn": "kw",
                    "name": "global"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "latest-year"
                  },
                  2022
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "country-observations"
                  },
                  274
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "metrics"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "energy.access",
                        "name": "electricity-percent"
                      },
                      {
                        "$edn": "kw",
                        "ns": "energy.final",
                        "name": "renewable-share-percent"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "geography-key"
                  },
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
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
                    "ns": "source",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "un-m49-overview"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "geography"
                  },
                  {
                    "$edn": "kw",
                    "name": "global"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "country-observations"
                  },
                  248
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "metrics"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "geo",
                        "name": "m49"
                      },
                      {
                        "$edn": "kw",
                        "ns": "country",
                        "name": "iso3"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "role"
                  },
                  {
                    "$edn": "kw",
                    "name": "official-crosswalk"
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "coverage",
          "name": "join-policy"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "iso3"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "worldbank-wdi"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "our-world-in-data"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "jp-go-meti-enecho"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "un-sdg"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "m49"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "un-sdg"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "rule"
              },
              "UN SDGのM49を、同じUN Statistics Divisionの固定済みM49→ISO3対応表でのみ機械的に結合する。名称文字列からの推定結合は行わない。"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "coverage",
          "name": "external-joins"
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
                    "ns": "join",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "legislation-jurisdictions"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "repository"
                  },
                  "cloud-itonami/app-itonami-global-legislation-datoms"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "file"
                  },
                  "data/datascript-tx.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "local-key"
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
                    "ns": "join",
                    "name": "remote-key"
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
                    "ns": "join",
                    "name": "remote-filter"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "ns": "jurisdiction",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "national"
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "rule"
                  },
                  "コード文字列の完全一致だけで結合する。名称や別表記からの推定結合は行わない（法令の EU とこちらの EUU は結合しない）。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "local-key-caveat"
                  },
                  ":country/iso3 は ISO 3166-1 alpha-3 だけではない。World Bank の集計コード（WLD・EUU・ARB など）と XKX を含む。結合相手の無い値は :local-unmatched に数える。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "measured"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-jurisdictions"
                        },
                        198
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-national"
                        },
                        189
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "matched"
                        },
                        189
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-national-unmatched"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-not-national"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "ACHPR",
                            "COE",
                            "EU",
                            "IACHR",
                            "ICC",
                            "ICJ",
                            "ITLOS",
                            "UN",
                            "WTOAB"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "local-distinct"
                        },
                        279
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "local-unmatched"
                        },
                        90
                      ]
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
                    "ns": "join",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "states-country-directories"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "repository"
                  },
                  "network-awai/app-itonami-states"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "directory"
                  },
                  "data/gov"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "local-key"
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
                    "ns": "join",
                    "name": "remote-key"
                  },
                  {
                    "$edn": "kw",
                    "name": "directory-name"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "rule"
                  },
                  "ディレクトリ名を大文字化した文字列との完全一致だけで結合する。名称や別表記からの推定結合は行わない（remote の ARU は local の ABW と結合しない。EU・XKX の別名主張もしない）。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "local-key-caveat"
                  },
                  ":country/iso3 は ISO 3166-1 alpha-3 だけではない。World Bank の集計コード（WLD・EUU・ARB など）と XKX を含む。結合相手の無い値は :local-unmatched に数える。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "measured"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-directories"
                        },
                        203
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-not-three-letter"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "0",
                            "INTL"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "matched"
                        },
                        200
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-unmatched"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "0",
                            "ARU",
                            "INTL"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "local-distinct"
                        },
                        279
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "local-unmatched"
                        },
                        79
                      ]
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
