// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: data/quality-report.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "data/quality-report.edn",
  "sourceSha256": "b8adb7237bd31f292ecc7e2240e5892a2cbb02840420e8e614040ada6c34212e",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataQualityReportRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":entities",
    "keyKind": "keyword",
    "localName": "entities",
    "osdkProperty": "entities",
    "occurrences": 4
  },
  {
    "ednKey": ":maximum-missing-required-provenance",
    "keyKind": "keyword",
    "localName": "maximum-missing-required-provenance",
    "osdkProperty": "maximumMissingRequiredProvenance",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-observations",
    "keyKind": "keyword",
    "localName": "minimum-observations",
    "osdkProperty": "minimumObservations",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-owid-iso3",
    "keyKind": "keyword",
    "localName": "minimum-owid-iso3",
    "osdkProperty": "minimumOwidIso3",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-un-sdg-official-iso3",
    "keyKind": "keyword",
    "localName": "minimum-un-sdg-official-iso3",
    "osdkProperty": "minimumUnSdgOfficialIso3",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-wdi-iso3",
    "keyKind": "keyword",
    "localName": "minimum-wdi-iso3",
    "osdkProperty": "minimumWdiIso3",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/as-of",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "as-of",
    "osdkProperty": "qualityAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/entities",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "entities",
    "osdkProperty": "qualityEntities",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/missing-required-provenance",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "missing-required-provenance",
    "osdkProperty": "qualityMissingRequiredProvenance",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/observations",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "observations",
    "osdkProperty": "qualityObservations",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/sources",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "sources",
    "osdkProperty": "qualitySources",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/thresholds",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "thresholds",
    "osdkProperty": "qualityThresholds",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/un-sdg-with-official-iso3",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "un-sdg-with-official-iso3",
    "osdkProperty": "qualityUnSdgWithOfficialIso3",
    "occurrences": 1
  },
  {
    "ednKey": ":source/jp-go-meti-enecho",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "jp-go-meti-enecho",
    "osdkProperty": "sourceJpGoMetiEnecho",
    "occurrences": 1
  },
  {
    "ednKey": ":source/our-world-in-data",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "our-world-in-data",
    "osdkProperty": "sourceOurWorldInData",
    "occurrences": 1
  },
  {
    "ednKey": ":source/un-sdg",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "un-sdg",
    "osdkProperty": "sourceUnSdg",
    "occurrences": 1
  },
  {
    "ednKey": ":source/worldbank-wdi",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "worldbank-wdi",
    "osdkProperty": "sourceWorldbankWdi",
    "occurrences": 1
  },
  {
    "ednKey": ":with-iso3",
    "keyKind": "keyword",
    "localName": "with-iso3",
    "osdkProperty": "withIso3",
    "occurrences": 4
  },
  {
    "ednKey": ":with-year",
    "keyKind": "keyword",
    "localName": "with-year",
    "osdkProperty": "withYear",
    "occurrences": 4
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataQualityReportRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::data/quality-report.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::data/quality-report.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::data/quality-report.edn#root",
      "qualityAsOf": "2026-11-21",
      "qualityEntities": 981,
      "qualityObservations": 981,
      "qualityMissingRequiredProvenance": 0,
      "qualityUnSdgWithOfficialIso3": 205,
      "qualitySources": "{\":source/jp-go-meti-enecho\":{\":entities\":1,\":with-iso3\":1,\":with-year\":1},\":source/our-world-in-data\":{\":entities\":197,\":with-iso3\":197,\":with-year\":197},\":source/un-sdg\":{\":entities\":274,\":with-iso3\":205,\":with-year\":274},\":source/worldbank-wdi\":{\":entities\":509,\":with-iso3\":509,\":with-year\":509}}",
      "qualityThresholds": "{\":minimum-observations\":900,\":minimum-wdi-iso3\":450,\":minimum-owid-iso3\":150,\":minimum-un-sdg-official-iso3\":180,\":maximum-missing-required-provenance\":0}"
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
          "name": "as-of",
          "ns": "quality"
        },
        "2026-11-21"
      ],
      [
        {
          "$edn": "kw",
          "name": "entities",
          "ns": "quality"
        },
        981
      ],
      [
        {
          "$edn": "kw",
          "name": "observations",
          "ns": "quality"
        },
        981
      ],
      [
        {
          "$edn": "kw",
          "name": "missing-required-provenance",
          "ns": "quality"
        },
        0
      ],
      [
        {
          "$edn": "kw",
          "name": "un-sdg-with-official-iso3",
          "ns": "quality"
        },
        205
      ],
      [
        {
          "$edn": "kw",
          "name": "sources",
          "ns": "quality"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "jp-go-meti-enecho",
                "ns": "source"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "entities"
                    },
                    1
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "with-iso3"
                    },
                    1
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "with-year"
                    },
                    1
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "our-world-in-data",
                "ns": "source"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "entities"
                    },
                    197
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "with-iso3"
                    },
                    197
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "with-year"
                    },
                    197
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "un-sdg",
                "ns": "source"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "entities"
                    },
                    274
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "with-iso3"
                    },
                    205
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "with-year"
                    },
                    274
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "worldbank-wdi",
                "ns": "source"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "entities"
                    },
                    509
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "with-iso3"
                    },
                    509
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "with-year"
                    },
                    509
                  ]
                ]
              }
            ]
          ],
          "defaultNs": "source"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "thresholds",
          "ns": "quality"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "minimum-observations"
              },
              900
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-wdi-iso3"
              },
              450
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-owid-iso3"
              },
              150
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-un-sdg-official-iso3"
              },
              180
            ],
            [
              {
                "$edn": "kw",
                "name": "maximum-missing-required-provenance"
              },
              0
            ]
          ]
        }
      ]
    ],
    "defaultNs": "quality"
  }
] as const;
