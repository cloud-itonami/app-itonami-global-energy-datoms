// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: connections/actors.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "connections/actors.edn",
  "sourceSha256": "3cd67eb2d80468e10a0e5c6581523afb7a0eec98601f657b53e6bc18fa8e231c",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ConnectionsActorsRecord",
  "ConnectionsActorsConnectionsConsumersItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":connections/consumers",
    "keyKind": "keyword",
    "namespace": "connections",
    "localName": "consumers",
    "osdkProperty": "connectionsConsumers",
    "occurrences": 1
  },
  {
    "ednKey": ":connections/invariant",
    "keyKind": "keyword",
    "namespace": "connections",
    "localName": "invariant",
    "osdkProperty": "connectionsInvariant",
    "occurrences": 1
  },
  {
    "ednKey": ":connections/version",
    "keyKind": "keyword",
    "namespace": "connections",
    "localName": "version",
    "osdkProperty": "connectionsVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":consumer/id",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "id",
    "osdkProperty": "consumerId",
    "occurrences": 6
  },
  {
    "ednKey": ":consumer/kind",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "kind",
    "osdkProperty": "consumerKind",
    "occurrences": 6
  },
  {
    "ednKey": ":consumer/query",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "query",
    "osdkProperty": "consumerQuery",
    "occurrences": 6
  },
  {
    "ednKey": ":consumer/required-provenance",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "required-provenance",
    "osdkProperty": "consumerRequiredProvenance",
    "occurrences": 6
  },
  {
    "ednKey": ":consumer/use",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "use",
    "osdkProperty": "consumerUse",
    "occurrences": 6
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ConnectionsActorsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#root",
      "connectionsVersion": 1,
      "connectionsConsumers": "[{\":consumer/id\":\"etzhayyim/com-etzhayyim-hikari\",\":consumer/kind\":\":energy-generation-actor\",\":consumer/use\":\"国別・地域別の再エネ比率、電源別発電量を、設備導入の外部ベースラインとして読む。個別地点の設計値や運転指令には使わない。\",\":consumer/query\":\":renewable-electricity-share-2022\",\":consumer/required-provenance\":[\":energy.observation/source\",\":energy.observation/release\",\":energy/year\"]},{\":consumer/id\":\"cloud-itonami/cloud-itonami-isic-3512\",\":consumer/kind\":\":community-energy-operator\",\":consumer/use\":\"系統接続・精算に関する法域別一次根拠とは分離した、比較・説明用の国別電源構成として読む。バッテリー dispatch や精算の入力値には用いない。\",\":consumer/query\":\":solar-generation-2024\",\":consumer/required-provenance\":[\":energy.observation/source\",\":energy.year\",\":country/iso3\"]},{\":consumer/id\":\"etzhayyim/com-etzhayyim-oil-coverage\",\":consumer/kind\":\":public-interest-coverage-actor\",\":consumer/use\":\"石油・ガス・石炭発電量と最終消費の比較、化石依存の公開分析に用いる。\",\":consumer/query\":\":renewable-electricity-share-2022\",\":consumer/required-provenance\":[\":energy.observation/source\",\":energy.year\",\":country/iso3\"]},{\":consumer/id\":\"etzhayyim/com-etzhayyim-hagukumi\",\":consumer/kind\":\":care-wellbecoming-actor\",\":consumer/use\":\"人口・平均寿命・電力アクセスを、地域集計のサービス容量検討に使う。個人の健康評価や適格性判定には使用しない。\",\":consumer/query\":\":population-and-life-expectancy-2022\",\":consumer/required-provenance\":[\":energy.observation/source\",\":energy.year\",\":country/iso3\"]},{\":consumer/id\":\"etzhayyim/com-etzhayyim-talent\",\":consumer/kind\":\":public-interest-talent-actor\",\":consumer/use\":\"人口・インターネット利用率・国別所得を、デジタル到達可能性の集計的背景として読む。個人の雇用順位付けには使用しない。\",\":consumer/query\":\":population-and-life-expectancy-2022\",\":consumer/required-provenance\":[\":energy.observation/source\",\":energy.year\",\":country/iso3\"]},{\":consumer/id\":\"any-datascript-or-kotoba-repository\",\":consumer/kind\":\":open-data-consumer\",\":consumer/use\":\"schema/energy.edn と data/datascript-tx.edn、または data/global-energy.kotoba.edn を read-only import する。\",\":consumer/query\":\":un-sdg-electricity-access-by-iso3-2022\",\":consumer/required-provenance\":[\":energy.observation/source\",\":energy.observation/release\",\":energy/year\"]}]",
      "connectionsInvariant": "統計値は比較・分析専用。観測値だけから設備を自動制御、契約を確定、または個人を評価しない。"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[0]",
      "consumerId": "etzhayyim/com-etzhayyim-hikari",
      "consumerKind": ":energy-generation-actor",
      "consumerUse": "国別・地域別の再エネ比率、電源別発電量を、設備導入の外部ベースラインとして読む。個別地点の設計値や運転指令には使わない。",
      "consumerQuery": ":renewable-electricity-share-2022",
      "consumerRequiredProvenance": "[\":energy.observation/source\",\":energy.observation/release\",\":energy/year\"]"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[1]",
      "consumerId": "cloud-itonami/cloud-itonami-isic-3512",
      "consumerKind": ":community-energy-operator",
      "consumerUse": "系統接続・精算に関する法域別一次根拠とは分離した、比較・説明用の国別電源構成として読む。バッテリー dispatch や精算の入力値には用いない。",
      "consumerQuery": ":solar-generation-2024",
      "consumerRequiredProvenance": "[\":energy.observation/source\",\":energy.year\",\":country/iso3\"]"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[2]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[2]",
      "consumerId": "etzhayyim/com-etzhayyim-oil-coverage",
      "consumerKind": ":public-interest-coverage-actor",
      "consumerUse": "石油・ガス・石炭発電量と最終消費の比較、化石依存の公開分析に用いる。",
      "consumerQuery": ":renewable-electricity-share-2022",
      "consumerRequiredProvenance": "[\":energy.observation/source\",\":energy.year\",\":country/iso3\"]"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[3]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[3]",
      "consumerId": "etzhayyim/com-etzhayyim-hagukumi",
      "consumerKind": ":care-wellbecoming-actor",
      "consumerUse": "人口・平均寿命・電力アクセスを、地域集計のサービス容量検討に使う。個人の健康評価や適格性判定には使用しない。",
      "consumerQuery": ":population-and-life-expectancy-2022",
      "consumerRequiredProvenance": "[\":energy.observation/source\",\":energy.year\",\":country/iso3\"]"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[4]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[4]",
      "consumerId": "etzhayyim/com-etzhayyim-talent",
      "consumerKind": ":public-interest-talent-actor",
      "consumerUse": "人口・インターネット利用率・国別所得を、デジタル到達可能性の集計的背景として読む。個人の雇用順位付けには使用しない。",
      "consumerQuery": ":population-and-life-expectancy-2022",
      "consumerRequiredProvenance": "[\":energy.observation/source\",\":energy.year\",\":country/iso3\"]"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[5]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::connections/actors.edn#:connections/consumers[5]",
      "consumerId": "any-datascript-or-kotoba-repository",
      "consumerKind": ":open-data-consumer",
      "consumerUse": "schema/energy.edn と data/datascript-tx.edn、または data/global-energy.kotoba.edn を read-only import する。",
      "consumerQuery": ":un-sdg-electricity-access-by-iso3-2022",
      "consumerRequiredProvenance": "[\":energy.observation/source\",\":energy.observation/release\",\":energy/year\"]"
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
          "ns": "connections",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "ns": "connections",
          "name": "consumers"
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "etzhayyim/com-etzhayyim-hikari"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "energy-generation-actor"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "国別・地域別の再エネ比率、電源別発電量を、設備導入の外部ベースラインとして読む。個別地点の設計値や運転指令には使わない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "renewable-electricity-share-2022"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "cloud-itonami/cloud-itonami-isic-3512"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "community-energy-operator"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "系統接続・精算に関する法域別一次根拠とは分離した、比較・説明用の国別電源構成として読む。バッテリー dispatch や精算の入力値には用いない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "solar-generation-2024"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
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
                        "name": "energy.year"
                      },
                      {
                        "$edn": "kw",
                        "ns": "country",
                        "name": "iso3"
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "etzhayyim/com-etzhayyim-oil-coverage"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "public-interest-coverage-actor"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "石油・ガス・石炭発電量と最終消費の比較、化石依存の公開分析に用いる。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "renewable-electricity-share-2022"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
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
                        "name": "energy.year"
                      },
                      {
                        "$edn": "kw",
                        "ns": "country",
                        "name": "iso3"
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "etzhayyim/com-etzhayyim-hagukumi"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "care-wellbecoming-actor"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "人口・平均寿命・電力アクセスを、地域集計のサービス容量検討に使う。個人の健康評価や適格性判定には使用しない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "population-and-life-expectancy-2022"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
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
                        "name": "energy.year"
                      },
                      {
                        "$edn": "kw",
                        "ns": "country",
                        "name": "iso3"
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "etzhayyim/com-etzhayyim-talent"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "public-interest-talent-actor"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "人口・インターネット利用率・国別所得を、デジタル到達可能性の集計的背景として読む。個人の雇用順位付けには使用しない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "population-and-life-expectancy-2022"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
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
                        "name": "energy.year"
                      },
                      {
                        "$edn": "kw",
                        "ns": "country",
                        "name": "iso3"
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "any-datascript-or-kotoba-repository"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "open-data-consumer"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "schema/energy.edn と data/datascript-tx.edn、または data/global-energy.kotoba.edn を read-only import する。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "un-sdg-electricity-access-by-iso3-2022"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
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
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "connections",
          "name": "invariant"
        },
        "統計値は比較・分析専用。観測値だけから設備を自動制御、契約を確定、または個人を評価しない。"
      ]
    ]
  }
] as const;
