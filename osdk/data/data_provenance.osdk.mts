// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: data/provenance.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "data/provenance.edn",
  "sourceSha256": "ba03d46d9720ef713c66768bce30b2f64b739d114add082ff94de0a37137147a",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataProvenanceRecord",
  "DataProvenanceSourcesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":build/as-of",
    "keyKind": "keyword",
    "namespace": "build",
    "localName": "as-of",
    "osdkProperty": "buildAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":build/note",
    "keyKind": "keyword",
    "namespace": "build",
    "localName": "note",
    "osdkProperty": "buildNote",
    "occurrences": 1
  },
  {
    "ednKey": ":source/entities",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "entities",
    "osdkProperty": "sourceEntities",
    "occurrences": 5
  },
  {
    "ednKey": ":source/id",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "id",
    "osdkProperty": "sourceId",
    "occurrences": 5
  },
  {
    "ednKey": ":source/repo",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "repo",
    "osdkProperty": "sourceRepo",
    "occurrences": 5
  },
  {
    "ednKey": ":source/role",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "role",
    "osdkProperty": "sourceRole",
    "occurrences": 1
  },
  {
    "ednKey": ":source/year",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "year",
    "osdkProperty": "sourceYear",
    "occurrences": 4
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataProvenanceRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#root",
      "buildAsOf": "2026-11-21",
      "sources": "[{\":source/id\":\":source/worldbank-wdi\",\":source/repo\":\"cloud-itonami/app-itonami-org.worldbank.api\",\":source/entities\":509,\":source/year\":2022},{\":source/id\":\":source/our-world-in-data\",\":source/repo\":\"cloud-itonami/app-itonami-org.ourworldindata\",\":source/entities\":197,\":source/year\":2024},{\":source/id\":\":source/jp-go-meti-enecho\",\":source/repo\":\"etzhayyim/jp.go.meti.enecho\",\":source/entities\":1,\":source/year\":2024},{\":source/id\":\":source/un-sdg\",\":source/repo\":\"cloud-itonami/app-itonami-org.un.unstats\",\":source/entities\":274,\":source/year\":2022},{\":source/id\":\":source/un-m49-overview\",\":source/repo\":\"cloud-itonami/app-itonami-org.un.unstats\",\":source/entities\":248,\":source/role\":\":geo-crosswalk\"}]",
      "buildNote": "METI unchanged: its upstream answered HTTP 403 to automated requests on 2026-11-21, so there is no new snapshot; its pin and release are unchanged."
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[0]",
      "sourceId": ":source/worldbank-wdi",
      "sourceRepo": "cloud-itonami/app-itonami-org.worldbank.api",
      "sourceEntities": 509,
      "sourceYear": 2022,
      "sourceRole": ""
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[1]",
      "sourceId": ":source/our-world-in-data",
      "sourceRepo": "cloud-itonami/app-itonami-org.ourworldindata",
      "sourceEntities": 197,
      "sourceYear": 2024,
      "sourceRole": ""
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[2]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[2]",
      "sourceId": ":source/jp-go-meti-enecho",
      "sourceRepo": "etzhayyim/jp.go.meti.enecho",
      "sourceEntities": 1,
      "sourceYear": 2024,
      "sourceRole": ""
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[3]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[3]",
      "sourceId": ":source/un-sdg",
      "sourceRepo": "cloud-itonami/app-itonami-org.un.unstats",
      "sourceEntities": 274,
      "sourceYear": 2022,
      "sourceRole": ""
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[4]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::data/provenance.edn#:sources[4]",
      "sourceId": ":source/un-m49-overview",
      "sourceRepo": "cloud-itonami/app-itonami-org.un.unstats",
      "sourceEntities": 248,
      "sourceYear": 0,
      "sourceRole": ":geo-crosswalk"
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
          "ns": "build",
          "name": "as-of"
        },
        "2026-11-21"
      ],
      [
        {
          "$edn": "kw",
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
                    "name": "id",
                    "ns": "source"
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
                    "name": "repo",
                    "ns": "source"
                  },
                  "cloud-itonami/app-itonami-org.worldbank.api"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  509
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "year",
                    "ns": "source"
                  },
                  2022
                ]
              ],
              "defaultNs": "source"
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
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
                    "name": "repo",
                    "ns": "source"
                  },
                  "cloud-itonami/app-itonami-org.ourworldindata"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  197
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "year",
                    "ns": "source"
                  },
                  2024
                ]
              ],
              "defaultNs": "source"
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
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
                    "name": "repo",
                    "ns": "source"
                  },
                  "etzhayyim/jp.go.meti.enecho"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "year",
                    "ns": "source"
                  },
                  2024
                ]
              ],
              "defaultNs": "source"
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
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
                    "name": "repo",
                    "ns": "source"
                  },
                  "cloud-itonami/app-itonami-org.un.unstats"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  274
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "year",
                    "ns": "source"
                  },
                  2022
                ]
              ],
              "defaultNs": "source"
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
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
                    "name": "repo",
                    "ns": "source"
                  },
                  "cloud-itonami/app-itonami-org.un.unstats"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  248
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "role",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "geo-crosswalk"
                  }
                ]
              ],
              "defaultNs": "source"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "build",
          "name": "note"
        },
        "METI unchanged: its upstream answered HTTP 403 to automated requests on 2026-11-21, so there is no new snapshot; its pin and release are unchanged."
      ]
    ]
  }
] as const;
