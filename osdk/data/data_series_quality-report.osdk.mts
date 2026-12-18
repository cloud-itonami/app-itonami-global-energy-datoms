// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: data/series/quality-report.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "data/series/quality-report.edn",
  "sourceSha256": "78e8d0d82006d028f8b4fa52f597eefd2242107b3c985e5cd1b6d9fe1bf1d354",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeriesQualityReportRecord"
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
    "ednKey": ":series/attributes",
    "keyKind": "keyword",
    "namespace": "series",
    "localName": "attributes",
    "osdkProperty": "seriesAttributes",
    "occurrences": 1
  },
  {
    "ednKey": ":series/economies",
    "keyKind": "keyword",
    "namespace": "series",
    "localName": "economies",
    "osdkProperty": "seriesEconomies",
    "occurrences": 1
  },
  {
    "ednKey": ":series/empty-economy-years",
    "keyKind": "keyword",
    "namespace": "series",
    "localName": "empty-economy-years",
    "osdkProperty": "seriesEmptyEconomyYears",
    "occurrences": 1
  },
  {
    "ednKey": ":series/entities",
    "keyKind": "keyword",
    "namespace": "series",
    "localName": "entities",
    "osdkProperty": "seriesEntities",
    "occurrences": 1
  },
  {
    "ednKey": ":series/release",
    "keyKind": "keyword",
    "namespace": "series",
    "localName": "release",
    "osdkProperty": "seriesRelease",
    "occurrences": 1
  },
  {
    "ednKey": ":series/repository",
    "keyKind": "keyword",
    "namespace": "series",
    "localName": "repository",
    "osdkProperty": "seriesRepository",
    "occurrences": 1
  },
  {
    "ednKey": ":series/revision",
    "keyKind": "keyword",
    "namespace": "series",
    "localName": "revision",
    "osdkProperty": "seriesRevision",
    "occurrences": 1
  },
  {
    "ednKey": ":series/years",
    "keyKind": "keyword",
    "namespace": "series",
    "localName": "years",
    "osdkProperty": "seriesYears",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeriesQualityReportRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::data/series/quality-report.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::data/series/quality-report.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::data/series/quality-report.edn#root",
      "seriesRepository": "cloud-itonami/app-itonami-org.worldbank.api",
      "seriesRevision": "380b43a0177294dd68ab1abbc97ddaa3890f17f7",
      "seriesRelease": "2026-11-21T02:07:49Z",
      "seriesEntities": 6264,
      "seriesEconomies": 261,
      "seriesYears": "[2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023]",
      "seriesAttributes": "{\":connectivity/internet-users-percent\":5240,\":demography/population-total\":6264,\":economy/gdp-per-capita-current-usd\":6098,\":energy.electricity/fossil-share-percent\":5881,\":energy.electricity/nuclear-share-percent\":5663,\":energy.electricity/renewable-share-percent\":5413,\":energy.final/renewable-share-percent\":5626,\":health/life-expectancy-at-birth-years\":6264}",
      "seriesEmptyEconomyYears": 0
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
          "name": "repository",
          "ns": "series"
        },
        "cloud-itonami/app-itonami-org.worldbank.api"
      ],
      [
        {
          "$edn": "kw",
          "name": "revision",
          "ns": "series"
        },
        "380b43a0177294dd68ab1abbc97ddaa3890f17f7"
      ],
      [
        {
          "$edn": "kw",
          "name": "release",
          "ns": "series"
        },
        "2026-11-21T02:07:49Z"
      ],
      [
        {
          "$edn": "kw",
          "name": "entities",
          "ns": "series"
        },
        6264
      ],
      [
        {
          "$edn": "kw",
          "name": "economies",
          "ns": "series"
        },
        261
      ],
      [
        {
          "$edn": "kw",
          "name": "years",
          "ns": "series"
        },
        {
          "$edn": "vec",
          "items": [
            2000,
            2001,
            2002,
            2003,
            2004,
            2005,
            2006,
            2007,
            2008,
            2009,
            2010,
            2011,
            2012,
            2013,
            2014,
            2015,
            2016,
            2017,
            2018,
            2019,
            2020,
            2021,
            2022,
            2023
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "attributes",
          "ns": "series"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "connectivity",
                "name": "internet-users-percent"
              },
              5240
            ],
            [
              {
                "$edn": "kw",
                "ns": "demography",
                "name": "population-total"
              },
              6264
            ],
            [
              {
                "$edn": "kw",
                "ns": "economy",
                "name": "gdp-per-capita-current-usd"
              },
              6098
            ],
            [
              {
                "$edn": "kw",
                "ns": "energy.electricity",
                "name": "fossil-share-percent"
              },
              5881
            ],
            [
              {
                "$edn": "kw",
                "ns": "energy.electricity",
                "name": "nuclear-share-percent"
              },
              5663
            ],
            [
              {
                "$edn": "kw",
                "ns": "energy.electricity",
                "name": "renewable-share-percent"
              },
              5413
            ],
            [
              {
                "$edn": "kw",
                "ns": "energy.final",
                "name": "renewable-share-percent"
              },
              5626
            ],
            [
              {
                "$edn": "kw",
                "ns": "health",
                "name": "life-expectancy-at-birth-years"
              },
              6264
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "empty-economy-years",
          "ns": "series"
        },
        0
      ]
    ],
    "defaultNs": "series"
  }
] as const;
