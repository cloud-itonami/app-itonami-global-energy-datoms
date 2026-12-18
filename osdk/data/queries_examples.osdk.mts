// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: queries/examples.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "queries/examples.edn",
  "sourceSha256": "813944404a052ad205f40c0397e5f0208593371a139e5d3e55a2d462be357a67",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "QueriesExamplesRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":args",
    "keyKind": "keyword",
    "localName": "args",
    "osdkProperty": "args",
    "occurrences": 8
  },
  {
    "ednKey": ":japan-official-non-fossil-share-2024",
    "keyKind": "keyword",
    "localName": "japan-official-non-fossil-share-2024",
    "osdkProperty": "japanOfficialNonFossilShare2024",
    "occurrences": 1
  },
  {
    "ednKey": ":owid-electricity-series-solar-jpn-1920-2025",
    "keyKind": "keyword",
    "localName": "owid-electricity-series-solar-jpn-1920-2025",
    "osdkProperty": "owidElectricitySeriesSolarJpn19202025",
    "occurrences": 1
  },
  {
    "ednKey": ":population-and-life-expectancy-2022",
    "keyKind": "keyword",
    "localName": "population-and-life-expectancy-2022",
    "osdkProperty": "populationAndLifeExpectancy2022",
    "occurrences": 1
  },
  {
    "ednKey": ":queries",
    "keyKind": "keyword",
    "localName": "queries",
    "osdkProperty": "queries",
    "occurrences": 1
  },
  {
    "ednKey": ":query",
    "keyKind": "keyword",
    "localName": "query",
    "osdkProperty": "query",
    "occurrences": 8
  },
  {
    "ednKey": ":renewable-electricity-share-2022",
    "keyKind": "keyword",
    "localName": "renewable-electricity-share-2022",
    "osdkProperty": "renewableElectricityShare2022",
    "occurrences": 1
  },
  {
    "ednKey": ":solar-generation-2024",
    "keyKind": "keyword",
    "localName": "solar-generation-2024",
    "osdkProperty": "solarGeneration2024",
    "occurrences": 1
  },
  {
    "ednKey": ":un-sdg-electricity-access-2022",
    "keyKind": "keyword",
    "localName": "un-sdg-electricity-access-2022",
    "osdkProperty": "unSdgElectricityAccess2022",
    "occurrences": 1
  },
  {
    "ednKey": ":un-sdg-electricity-access-by-iso3-2022",
    "keyKind": "keyword",
    "localName": "un-sdg-electricity-access-by-iso3-2022",
    "osdkProperty": "unSdgElectricityAccessByIso32022",
    "occurrences": 1
  },
  {
    "ednKey": ":usage",
    "keyKind": "keyword",
    "localName": "usage",
    "osdkProperty": "usage",
    "occurrences": 1
  },
  {
    "ednKey": ":worldbank-wdi-series-renewable-share-jpn-2000-2023",
    "keyKind": "keyword",
    "localName": "worldbank-wdi-series-renewable-share-jpn-2000-2023",
    "osdkProperty": "worldbankWdiSeriesRenewableShareJpn20002023",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "QueriesExamplesRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::queries/examples.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::queries/examples.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::queries/examples.edn#root",
      "queries": "{\":renewable-electricity-share-2022\":{\":args\":[],\":query\":[\":find\",\"?country\",\"?share\",\":in\",\"$\",\":where\",[\"?e\",\":energy.observation/source\",\":source/worldbank-wdi\"],[\"?e\",\":country/iso3\",\"?country\"],[\"?e\",\":energy.electricity/renewable-share-percent\",\"?share\"]]},\":worldbank-wdi-series-renewable-share-jpn-2000-2023\":{\":args\":[],\":query\":[\":find\",\"?year\",\"?share\",\":in\",\"$\",\":where\",[\"?e\",\":energy.observation/source\",\":source/worldbank-wdi-series\"],[\"?e\",\":country/iso3\",\"JPN\"],[\"?e\",\":energy/year\",\"?year\"],[\"?e\",\":energy.electricity/renewable-share-percent\",\"?share\"]]},\":owid-electricity-series-solar-jpn-1920-2025\":{\":args\":[],\":query\":[\":find\",\"?year\",\"?twh\",\":in\",\"$\",\":where\",[\"?e\",\":energy.observation/source\",\":source/our-world-in-data-series\"],[\"?e\",\":country/iso3\",\"JPN\"],[\"?e\",\":energy/year\",\"?year\"],[\"?e\",\":energy.electricity/solar-twh\",\"?twh\"]]},\":solar-generation-2024\":{\":args\":[],\":query\":[\":find\",\"?country\",\"?twh\",\":in\",\"$\",\":where\",[\"?e\",\":energy.observation/source\",\":source/our-world-in-data\"],[\"?e\",\":country/iso3\",\"?country\"],[\"?e\",\":energy.electricity/solar-twh\",\"?twh\"]]},\":japan-official-non-fossil-share-2024\":{\":args\":[],\":query\":[\":find\",\"?share\",\".\",\":where\",[\"?e\",\":energy.observation/source\",\":source/jp-go-meti-enecho\"],[\"?e\",\":country/iso3\",\"JPN\"],[\"?e\",\":energy/year\",2024],[\"?e\",\":energy.electricity/non-fossil-share-percent\",\"?share\"]]},\":un-sdg-electricity-access-2022\":{\":args\":[],\":query\":[\":find\",\"?m49\",\"?percent\",\":in\",\"$\",\":where\",[\"?e\",\":energy.observation/source\",\":source/un-sdg\"],[\"?e\",\":geo/m49\",\"?m49\"],[\"?e\",\":energy.access/electricity-percent\",\"?percent\"]]},\":un-sdg-electricity-access-by-iso3-2022\":{\":args\":[],\":query\":[\":find\",\"?country\",\"?percent\",\":in\",\"$\",\":where\",[\"?e\",\":energy.observation/source\",\":source/un-sdg\"],[\"?e\",\":country/iso3\",\"?country\"],[\"?e\",\":geo/crosswalk-source\",\":source/un-m49-overview\"],[\"?e\",\":energy.access/electricity-percent\",\"?percent\"]]},\":population-and-life-expectancy-2022\":{\":args\":[],\":query\":[\":find\",\"?country\",\"?population\",\"?years\",\":in\",\"$\",\":where\",[\"?e\",\":energy.observation/source\",\":source/worldbank-wdi\"],[\"?e\",\":country/iso3\",\"?country\"],[\"?e\",\":energy/year\",2022],[\"?e\",\":demography/population-total\",\"?population\"],[\"?e\",\":health/life-expectancy-at-birth-years\",\"?years\"]]}}",
      "usage": "(require '[datascript.core :as d] '[clojure.edn :as edn]) (def db (d/db-with (d/empty-db (edn/read-string (slurp \"schema/energy.edn\"))) (edn/read-string (slurp \"data/datascript-tx.edn\")))) (d/q (:query (get-in (edn/read-string (slurp \"queries/examples.edn\")) [:queries :solar-generation-2024])) db)"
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
          "name": "queries"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "renewable-electricity-share-2022"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?country"
                        },
                        {
                          "$edn": "sym",
                          "name": "?share"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "source"
                            },
                            {
                              "$edn": "kw",
                              "ns": "source",
                              "name": "worldbank-wdi"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "country",
                              "name": "iso3"
                            },
                            {
                              "$edn": "sym",
                              "name": "?country"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "renewable-share-percent"
                            },
                            {
                              "$edn": "sym",
                              "name": "?share"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "worldbank-wdi-series-renewable-share-jpn-2000-2023"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?year"
                        },
                        {
                          "$edn": "sym",
                          "name": "?share"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "source"
                            },
                            {
                              "$edn": "kw",
                              "ns": "source",
                              "name": "worldbank-wdi-series"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "country",
                              "name": "iso3"
                            },
                            "JPN"
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy",
                              "name": "year"
                            },
                            {
                              "$edn": "sym",
                              "name": "?year"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "renewable-share-percent"
                            },
                            {
                              "$edn": "sym",
                              "name": "?share"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "owid-electricity-series-solar-jpn-1920-2025"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?year"
                        },
                        {
                          "$edn": "sym",
                          "name": "?twh"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "source"
                            },
                            {
                              "$edn": "kw",
                              "ns": "source",
                              "name": "our-world-in-data-series"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "country",
                              "name": "iso3"
                            },
                            "JPN"
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy",
                              "name": "year"
                            },
                            {
                              "$edn": "sym",
                              "name": "?year"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "solar-twh"
                            },
                            {
                              "$edn": "sym",
                              "name": "?twh"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "solar-generation-2024"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?country"
                        },
                        {
                          "$edn": "sym",
                          "name": "?twh"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "source"
                            },
                            {
                              "$edn": "kw",
                              "ns": "source",
                              "name": "our-world-in-data"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "country",
                              "name": "iso3"
                            },
                            {
                              "$edn": "sym",
                              "name": "?country"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "solar-twh"
                            },
                            {
                              "$edn": "sym",
                              "name": "?twh"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "japan-official-non-fossil-share-2024"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?share"
                        },
                        {
                          "$edn": "sym",
                          "name": "."
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "source"
                            },
                            {
                              "$edn": "kw",
                              "ns": "source",
                              "name": "jp-go-meti-enecho"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "country",
                              "name": "iso3"
                            },
                            "JPN"
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy",
                              "name": "year"
                            },
                            2024
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.electricity",
                              "name": "non-fossil-share-percent"
                            },
                            {
                              "$edn": "sym",
                              "name": "?share"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "un-sdg-electricity-access-2022"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?m49"
                        },
                        {
                          "$edn": "sym",
                          "name": "?percent"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "source"
                            },
                            {
                              "$edn": "kw",
                              "ns": "source",
                              "name": "un-sdg"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "geo",
                              "name": "m49"
                            },
                            {
                              "$edn": "sym",
                              "name": "?m49"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.access",
                              "name": "electricity-percent"
                            },
                            {
                              "$edn": "sym",
                              "name": "?percent"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "un-sdg-electricity-access-by-iso3-2022"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?country"
                        },
                        {
                          "$edn": "sym",
                          "name": "?percent"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "source"
                            },
                            {
                              "$edn": "kw",
                              "ns": "source",
                              "name": "un-sdg"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "country",
                              "name": "iso3"
                            },
                            {
                              "$edn": "sym",
                              "name": "?country"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "geo",
                              "name": "crosswalk-source"
                            },
                            {
                              "$edn": "kw",
                              "ns": "source",
                              "name": "un-m49-overview"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.access",
                              "name": "electricity-percent"
                            },
                            {
                              "$edn": "sym",
                              "name": "?percent"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "population-and-life-expectancy-2022"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?country"
                        },
                        {
                          "$edn": "sym",
                          "name": "?population"
                        },
                        {
                          "$edn": "sym",
                          "name": "?years"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy.observation",
                              "name": "source"
                            },
                            {
                              "$edn": "kw",
                              "ns": "source",
                              "name": "worldbank-wdi"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "country",
                              "name": "iso3"
                            },
                            {
                              "$edn": "sym",
                              "name": "?country"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "energy",
                              "name": "year"
                            },
                            2022
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "demography",
                              "name": "population-total"
                            },
                            {
                              "$edn": "sym",
                              "name": "?population"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "health",
                              "name": "life-expectancy-at-birth-years"
                            },
                            {
                              "$edn": "sym",
                              "name": "?years"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "usage"
        },
        "(require '[datascript.core :as d] '[clojure.edn :as edn]) (def db (d/db-with (d/empty-db (edn/read-string (slurp \"schema/energy.edn\"))) (edn/read-string (slurp \"data/datascript-tx.edn\")))) (d/q (:query (get-in (edn/read-string (slurp \"queries/examples.edn\")) [:queries :solar-generation-2024])) db)"
      ]
    ]
  }
] as const;
