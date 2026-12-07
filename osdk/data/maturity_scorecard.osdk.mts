// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: maturity/scorecard.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "maturity/scorecard.edn",
  "sourceSha256": "9e8a7d83857d5cbfc998c7ca12f9c09e69590e1a846b19493db49647fa556874",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "MaturityScorecardRecord",
  "MaturityScorecardMaturityCriteriaItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":criterion",
    "keyKind": "keyword",
    "localName": "criterion",
    "osdkProperty": "criterion",
    "occurrences": 13
  },
  {
    "ednKey": ":evidence",
    "keyKind": "keyword",
    "localName": "evidence",
    "osdkProperty": "evidence",
    "occurrences": 13
  },
  {
    "ednKey": ":maturity/as-of",
    "keyKind": "keyword",
    "namespace": "maturity",
    "localName": "as-of",
    "osdkProperty": "maturityAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":maturity/criteria",
    "keyKind": "keyword",
    "namespace": "maturity",
    "localName": "criteria",
    "osdkProperty": "maturityCriteria",
    "occurrences": 1
  },
  {
    "ednKey": ":maturity/level",
    "keyKind": "keyword",
    "namespace": "maturity",
    "localName": "level",
    "osdkProperty": "maturityLevel",
    "occurrences": 1
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 13
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "MaturityScorecardRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#root",
      "maturityAsOf": "2026-07-10",
      "maturityLevel": ":r7-quality-observable",
      "maturityCriteria": "[{\":criterion\":\":separate-source-datasets\",\":status\":\":met\",\":evidence\":[\"etzhayyim/jp.go.meti.enecho\",\"etzhayyim/org.worldbank.api\",\"etzhayyim/org.ourworldindata\",\"etzhayyim/org.un.unstats\"]},{\":criterion\":\":raw-integrity\",\":status\":\":partial\",\":evidence\":\"通常Gitの原典はCIでSHA-256検証。B2 git-annex原典はCIでポインタ検証、実体fsckはB2認証を持つ保全環境で実行\"},{\":criterion\":\":semantic-schema\",\":status\":\":met\",\":evidence\":\"schema/energy.edn\"},{\":criterion\":\":provenance-per-observation\",\":status\":\":met\",\":evidence\":[\":energy.observation/source\",\":energy.observation/release\",\":energy/year\"]},{\":criterion\":\":datascript-query-verification\",\":status\":\":met\",\":evidence\":\"queries/examples.edn を Datascript db-with で実行\"},{\":criterion\":\":kotoba-eavt-export\",\":status\":\":met\",\":evidence\":\"data/global-energy.kotoba.edn\"},{\":criterion\":\":consumer-contracts\",\":status\":\":met\",\":evidence\":\"connections/actors.edn\"},{\":criterion\":\":locked-source-revisions\",\":status\":\":met\",\":evidence\":\"sources.lock.edn + contract.yml の immutable revision checkout\"},{\":criterion\":\":ci-contract-validation\",\":status\":\":met\",\":evidence\":\"GitHub Actions: source hash verification → deterministic build → generated diff gate → Datascript contract test\"},{\":criterion\":\":automated-refresh\",\":status\":\":met\",\":evidence\":\".github/workflows/upstream-drift.yml。週次のread-only drift reportで、raw・lock・公開物を自動更新しない\"},{\":criterion\":\":read-only-consumer-adapter\",\":status\":\":met\",\":evidence\":\"adapters/read_only.cljk + connections/actors.edn\"},{\":criterion\":\":coverage-quality-gate\",\":status\":\":met\",\":evidence\":\"data/quality-report.edn + query_contract.clj。出典別ISO3件数・UN公式crosswalk・必須provenanceを下限検証\"},{\":criterion\":\":official-m49-iso3-crosswalk\",\":status\":\":met\",\":evidence\":\"org.un.unstats/raw/m49/overview-en.html → derived/m49-iso3.edn。UN SDG entityへ :country/iso3 を付与\"}]"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[0]",
      "criterion": ":separate-source-datasets",
      "status": ":met",
      "evidence": "[\"etzhayyim/jp.go.meti.enecho\",\"etzhayyim/org.worldbank.api\",\"etzhayyim/org.ourworldindata\",\"etzhayyim/org.un.unstats\"]"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[1]",
      "criterion": ":raw-integrity",
      "status": ":partial",
      "evidence": "通常Gitの原典はCIでSHA-256検証。B2 git-annex原典はCIでポインタ検証、実体fsckはB2認証を持つ保全環境で実行"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[2]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[2]",
      "criterion": ":semantic-schema",
      "status": ":met",
      "evidence": "schema/energy.edn"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[3]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[3]",
      "criterion": ":provenance-per-observation",
      "status": ":met",
      "evidence": "[\":energy.observation/source\",\":energy.observation/release\",\":energy/year\"]"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[4]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[4]",
      "criterion": ":datascript-query-verification",
      "status": ":met",
      "evidence": "queries/examples.edn を Datascript db-with で実行"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[5]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[5]",
      "criterion": ":kotoba-eavt-export",
      "status": ":met",
      "evidence": "data/global-energy.kotoba.edn"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[6]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[6]",
      "criterion": ":consumer-contracts",
      "status": ":met",
      "evidence": "connections/actors.edn"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[7]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[7]",
      "criterion": ":locked-source-revisions",
      "status": ":met",
      "evidence": "sources.lock.edn + contract.yml の immutable revision checkout"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[8]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[8]",
      "criterion": ":ci-contract-validation",
      "status": ":met",
      "evidence": "GitHub Actions: source hash verification → deterministic build → generated diff gate → Datascript contract test"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[9]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[9]",
      "criterion": ":automated-refresh",
      "status": ":met",
      "evidence": ".github/workflows/upstream-drift.yml。週次のread-only drift reportで、raw・lock・公開物を自動更新しない"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[10]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[10]",
      "criterion": ":read-only-consumer-adapter",
      "status": ":met",
      "evidence": "adapters/read_only.cljk + connections/actors.edn"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[11]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[11]",
      "criterion": ":coverage-quality-gate",
      "status": ":met",
      "evidence": "data/quality-report.edn + query_contract.clj。出典別ISO3件数・UN公式crosswalk・必須provenanceを下限検証"
    }
  },
  {
    "objectApiName": "MaturityScorecardMaturityCriteriaItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[12]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::maturity/scorecard.edn#:maturity/criteria[12]",
      "criterion": ":official-m49-iso3-crosswalk",
      "status": ":met",
      "evidence": "org.un.unstats/raw/m49/overview-en.html → derived/m49-iso3.edn。UN SDG entityへ :country/iso3 を付与"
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
          "ns": "maturity",
          "name": "as-of"
        },
        "2026-07-10"
      ],
      [
        {
          "$edn": "kw",
          "ns": "maturity",
          "name": "level"
        },
        {
          "$edn": "kw",
          "name": "r7-quality-observable"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "maturity",
          "name": "criteria"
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
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "separate-source-datasets"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "etzhayyim/jp.go.meti.enecho",
                      "etzhayyim/org.worldbank.api",
                      "etzhayyim/org.ourworldindata",
                      "etzhayyim/org.un.unstats"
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
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "raw-integrity"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "partial"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "通常Gitの原典はCIでSHA-256検証。B2 git-annex原典はCIでポインタ検証、実体fsckはB2認証を持つ保全環境で実行"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "semantic-schema"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "schema/energy.edn"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "provenance-per-observation"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "energy.observation",
                        "name": "source"
                      },
                      {
                        "$edn": "kw",
                        "ns": "energy.observation",
                        "name": "release"
                      },
                      {
                        "$edn": "kw",
                        "ns": "energy",
                        "name": "year"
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
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "datascript-query-verification"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "queries/examples.edn を Datascript db-with で実行"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "kotoba-eavt-export"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "data/global-energy.kotoba.edn"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "consumer-contracts"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "connections/actors.edn"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "locked-source-revisions"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "sources.lock.edn + contract.yml の immutable revision checkout"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "ci-contract-validation"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "GitHub Actions: source hash verification → deterministic build → generated diff gate → Datascript contract test"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "automated-refresh"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  ".github/workflows/upstream-drift.yml。週次のread-only drift reportで、raw・lock・公開物を自動更新しない"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "read-only-consumer-adapter"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "adapters/read_only.cljk + connections/actors.edn"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "coverage-quality-gate"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "data/quality-report.edn + query_contract.clj。出典別ISO3件数・UN公式crosswalk・必須provenanceを下限検証"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "criterion"
                  },
                  {
                    "$edn": "kw",
                    "name": "official-m49-iso3-crosswalk"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "met"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "evidence"
                  },
                  "org.un.unstats/raw/m49/overview-en.html → derived/m49-iso3.edn。UN SDG entityへ :country/iso3 を付与"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
