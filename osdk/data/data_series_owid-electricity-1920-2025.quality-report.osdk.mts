// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: data/series/owid-electricity-1920-2025.quality-report.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "data/series/owid-electricity-1920-2025.quality-report.edn",
  "sourceSha256": "a838b405d0224e007cc51a1d7ec7298cb771c486aa6a812cf4dab262d650cebc",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeriesOwidElectricity19202025QualityReportRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":energy.electricity/bioenergy-twh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "bioenergy-twh",
    "osdkProperty": "energyElectricityBioenergyTwh",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/coal-twh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "coal-twh",
    "osdkProperty": "energyElectricityCoalTwh",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/gas-twh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "gas-twh",
    "osdkProperty": "energyElectricityGasTwh",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/hydropower-twh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "hydropower-twh",
    "osdkProperty": "energyElectricityHydropowerTwh",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/nuclear-twh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "nuclear-twh",
    "osdkProperty": "energyElectricityNuclearTwh",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/oil-twh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "oil-twh",
    "osdkProperty": "energyElectricityOilTwh",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/other-renewables-twh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "other-renewables-twh",
    "osdkProperty": "energyElectricityOtherRenewablesTwh",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/solar-twh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "solar-twh",
    "osdkProperty": "energyElectricitySolarTwh",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/wind-twh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "wind-twh",
    "osdkProperty": "energyElectricityWindTwh",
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
    "objectApiName": "SeriesOwidElectricity19202025QualityReportRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::data/series/owid-electricity-1920-2025.quality-report.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::data/series/owid-electricity-1920-2025.quality-report.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::data/series/owid-electricity-1920-2025.quality-report.edn#root",
      "seriesRepository": "cloud-itonami/app-itonami-org.ourworldindata",
      "seriesRevision": "0f13c95e5c7827e08ee7db4629adaa4c5e900fe0",
      "seriesRelease": "2026-11-21T02:37:15Z",
      "seriesEntities": 8830,
      "seriesEconomies": 214,
      "seriesYears": "[1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025]",
      "seriesAttributes": "{\":energy.electricity/bioenergy-twh\":8830,\":energy.electricity/coal-twh\":6072,\":energy.electricity/gas-twh\":5974,\":energy.electricity/hydropower-twh\":7785,\":energy.electricity/nuclear-twh\":8318,\":energy.electricity/oil-twh\":6156,\":energy.electricity/other-renewables-twh\":7267,\":energy.electricity/solar-twh\":7018,\":energy.electricity/wind-twh\":6876}",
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
        "cloud-itonami/app-itonami-org.ourworldindata"
      ],
      [
        {
          "$edn": "kw",
          "name": "revision",
          "ns": "series"
        },
        "0f13c95e5c7827e08ee7db4629adaa4c5e900fe0"
      ],
      [
        {
          "$edn": "kw",
          "name": "release",
          "ns": "series"
        },
        "2026-11-21T02:37:15Z"
      ],
      [
        {
          "$edn": "kw",
          "name": "entities",
          "ns": "series"
        },
        8830
      ],
      [
        {
          "$edn": "kw",
          "name": "economies",
          "ns": "series"
        },
        214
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
            1920,
            1921,
            1922,
            1923,
            1924,
            1925,
            1926,
            1927,
            1928,
            1929,
            1930,
            1931,
            1932,
            1933,
            1934,
            1935,
            1936,
            1937,
            1938,
            1939,
            1940,
            1941,
            1942,
            1943,
            1944,
            1945,
            1946,
            1947,
            1948,
            1949,
            1950,
            1951,
            1952,
            1953,
            1954,
            1955,
            1956,
            1957,
            1958,
            1959,
            1960,
            1961,
            1962,
            1963,
            1964,
            1965,
            1966,
            1967,
            1968,
            1969,
            1970,
            1971,
            1972,
            1973,
            1974,
            1975,
            1976,
            1977,
            1978,
            1979,
            1980,
            1981,
            1982,
            1983,
            1984,
            1985,
            1986,
            1987,
            1988,
            1989,
            1990,
            1991,
            1992,
            1993,
            1994,
            1995,
            1996,
            1997,
            1998,
            1999,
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
            2023,
            2024,
            2025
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
                "name": "bioenergy-twh",
                "ns": "energy.electricity"
              },
              8830
            ],
            [
              {
                "$edn": "kw",
                "name": "coal-twh",
                "ns": "energy.electricity"
              },
              6072
            ],
            [
              {
                "$edn": "kw",
                "name": "gas-twh",
                "ns": "energy.electricity"
              },
              5974
            ],
            [
              {
                "$edn": "kw",
                "name": "hydropower-twh",
                "ns": "energy.electricity"
              },
              7785
            ],
            [
              {
                "$edn": "kw",
                "name": "nuclear-twh",
                "ns": "energy.electricity"
              },
              8318
            ],
            [
              {
                "$edn": "kw",
                "name": "oil-twh",
                "ns": "energy.electricity"
              },
              6156
            ],
            [
              {
                "$edn": "kw",
                "name": "other-renewables-twh",
                "ns": "energy.electricity"
              },
              7267
            ],
            [
              {
                "$edn": "kw",
                "name": "solar-twh",
                "ns": "energy.electricity"
              },
              7018
            ],
            [
              {
                "$edn": "kw",
                "name": "wind-twh",
                "ns": "energy.electricity"
              },
              6876
            ]
          ],
          "defaultNs": "energy.electricity"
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
