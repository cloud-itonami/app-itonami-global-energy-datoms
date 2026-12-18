// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: docs/upstream-drift/2026-11-21.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "docs/upstream-drift/2026-11-21.edn",
  "sourceSha256": "48ebe8414150b338f92d10ece875b6f4140fc782d152edf686b80f56c9176257",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "UpstreamDrift20261121Record",
  "UpstreamDrift20261121ReportLockedSourcesItem",
  "UpstreamDrift20261121ReportRowsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 6
  },
  {
    "ednKey": ":failure-detail",
    "keyKind": "keyword",
    "localName": "failure-detail",
    "osdkProperty": "failureDetail",
    "occurrences": 2
  },
  {
    "ednKey": ":label",
    "keyKind": "keyword",
    "localName": "label",
    "osdkProperty": "label",
    "occurrences": 6
  },
  {
    "ednKey": ":observed-sha256",
    "keyKind": "keyword",
    "localName": "observed-sha256",
    "osdkProperty": "observedSha256",
    "occurrences": 2
  },
  {
    "ednKey": ":pinned-sha256",
    "keyKind": "keyword",
    "localName": "pinned-sha256",
    "osdkProperty": "pinnedSha256",
    "occurrences": 6
  },
  {
    "ednKey": ":report/generated-at-utc",
    "keyKind": "keyword",
    "namespace": "report",
    "localName": "generated-at-utc",
    "osdkProperty": "reportGeneratedAtUtc",
    "occurrences": 1
  },
  {
    "ednKey": ":report/id",
    "keyKind": "keyword",
    "namespace": "report",
    "localName": "id",
    "osdkProperty": "reportId",
    "occurrences": 1
  },
  {
    "ednKey": ":report/locked-sources",
    "keyKind": "keyword",
    "namespace": "report",
    "localName": "locked-sources",
    "osdkProperty": "reportLockedSources",
    "occurrences": 1
  },
  {
    "ednKey": ":report/rows",
    "keyKind": "keyword",
    "namespace": "report",
    "localName": "rows",
    "osdkProperty": "reportRows",
    "occurrences": 1
  },
  {
    "ednKey": ":report/script",
    "keyKind": "keyword",
    "namespace": "report",
    "localName": "script",
    "osdkProperty": "reportScript",
    "occurrences": 1
  },
  {
    "ednKey": ":report/script-sha256",
    "keyKind": "keyword",
    "namespace": "report",
    "localName": "script-sha256",
    "osdkProperty": "reportScriptSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 4
  },
  {
    "ednKey": ":requested-at-utc",
    "keyKind": "keyword",
    "localName": "requested-at-utc",
    "osdkProperty": "requestedAtUtc",
    "occurrences": 6
  },
  {
    "ednKey": ":revision",
    "keyKind": "keyword",
    "localName": "revision",
    "osdkProperty": "revision",
    "occurrences": 4
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 6
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 4
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "UpstreamDrift20261121Record",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#root",
      "reportId": "upstream-drift",
      "reportGeneratedAtUtc": "2026-11-21T02:25:41.105Z",
      "reportScript": "bin/report-upstream-drift.cljk",
      "reportScriptSha256": "73f8a7ea41b0ee105114af835fc5064af473b107cfe9792f3fe8e12a79d6e6bd",
      "reportLockedSources": "[{\":repository\":\"etzhayyim/jp.go.meti.enecho\",\":revision\":\"cc2d7e4f5400a1d6c06b6d8fa60345e37d8473b2\"},{\":repository\":\"etzhayyim/org.worldbank.api\",\":revision\":\"0869056d9baa7858c1da25e4e22324b7147cab05\"},{\":repository\":\"etzhayyim/org.ourworldindata\",\":revision\":\"c63c1aeaf654f125191b3ba25c01c4b78851dcef\"},{\":repository\":\"etzhayyim/org.un.unstats\",\":revision\":\"0bfe52c5e3296953d532327e163183cab7485f5e\"}]",
      "reportRows": "[{\":status\":\":unavailable\",\":url\":\"https://www.enecho.meti.go.jp/statistics/total_energy/pdf/gaiyou2024fykaku.pdf\",\":label\":\"https://www.enecho.meti.go.jp/statistics/total_energy/pdf/gaiyou2024fykaku.pdf\",\":pinned-sha256\":\"bd6f33b998aa00897692cec5e90a3906b98935733edbdba0a472742f994f8d7f\",\":failure-detail\":\"Command failed: curl --fail --location --silent --show-error --max-time 120 --max-filesize 5242880 --user-agent global-energy-datoms-drift-monitor/1.0 --write-out %{http_code} %{url_effective} --outpu\",\":bytes\":null,\":requested-at-utc\":\"2026-11-21T02:25:23.656Z\"},{\":status\":\":unavailable\",\":url\":\"https://www.enecho.meti.go.jp/statistics/electric_power/ep002/pdf/2024/0-2024.pdf\",\":label\":\"https://www.enecho.meti.go.jp/statistics/electric_power/ep002/pdf/2024/0-2024.pdf\",\":pinned-sha256\":\"8713a07fa999fa995d5ed6da00c7fa54dbeb45dded63d1de168e7f616fd8fdc5\",\":failure-detail\":\"Command failed: curl --fail --location --silent --show-error --max-time 120 --max-filesize 5242880 --user-agent global-energy-datoms-drift-monitor/1.0 --write-out %{http_code} %{url_effective} --outpu\",\":bytes\":null,\":requested-at-utc\":\"2026-11-21T02:25:34.482Z\"},{\":status\":\":changed\",\":url\":\"https://ourworldindata.org/grapher/electricity-prod-source-stacked.csv\",\":label\":\"https://ourworldindata.org/grapher/electricity-prod-source-stacked.csv\",\":pinned-sha256\":\"80dffb079603b05e4095b48c0ba0d17d93f1f87865a2fb228ab1d4b6b1102824\",\":observed-sha256\":\"3c1b33823486dfcb8f661ec3f64bb64a741ff460620f0efbb55545ed34fea97f\",\":bytes\":544028,\":requested-at-utc\":\"2026-11-21T02:25:34.671Z\"},{\":status\":\":not-configured\",\":label\":\"Proportion of population with access to electricity (%)\",\":pinned-sha256\":\"da652f422202a5674cf7e65c5733fcb46e82f65fb4dfa2c320a0a11b3042b881\",\":bytes\":null,\":requested-at-utc\":\"2026-11-21T02:25:35.391Z\"},{\":status\":\":not-configured\",\":label\":\"Renewable energy share in total final energy consumption (%)\",\":pinned-sha256\":\"f387ef0ecba7c14e7a84ae3c28a15289ea289489d6138e886a71e1744d3ac325\",\":bytes\":null,\":requested-at-utc\":\"2026-11-21T02:25:35.391Z\"},{\":status\":\":changed\",\":url\":\"https://unstats.un.org/unsd/methodology/m49/overview/\",\":label\":\"https://unstats.un.org/unsd/methodology/m49/overview/\",\":pinned-sha256\":\"748f6ff7380c8a50ea9448f068b79e3a1ee31be63207249e8cc89bf1eb969d11\",\":observed-sha256\":\"b9048114f6e7f2abda83bf03d4263c9d7cd1bd7230e3d0461025ee7839a7a1fb\",\":bytes\":1721575,\":requested-at-utc\":\"2026-11-21T02:25:35.391Z\"}]"
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportLockedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/locked-sources[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/locked-sources[0]",
      "repository": "etzhayyim/jp.go.meti.enecho",
      "revision": "cc2d7e4f5400a1d6c06b6d8fa60345e37d8473b2"
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportLockedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/locked-sources[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/locked-sources[1]",
      "repository": "etzhayyim/org.worldbank.api",
      "revision": "0869056d9baa7858c1da25e4e22324b7147cab05"
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportLockedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/locked-sources[2]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/locked-sources[2]",
      "repository": "etzhayyim/org.ourworldindata",
      "revision": "c63c1aeaf654f125191b3ba25c01c4b78851dcef"
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportLockedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/locked-sources[3]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/locked-sources[3]",
      "repository": "etzhayyim/org.un.unstats",
      "revision": "0bfe52c5e3296953d532327e163183cab7485f5e"
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[0]",
      "status": ":unavailable",
      "url": "https://www.enecho.meti.go.jp/statistics/total_energy/pdf/gaiyou2024fykaku.pdf",
      "label": "https://www.enecho.meti.go.jp/statistics/total_energy/pdf/gaiyou2024fykaku.pdf",
      "pinnedSha256": "bd6f33b998aa00897692cec5e90a3906b98935733edbdba0a472742f994f8d7f",
      "failureDetail": "Command failed: curl --fail --location --silent --show-error --max-time 120 --max-filesize 5242880 --user-agent global-energy-datoms-drift-monitor/1.0 --write-out %{http_code} %{url_effective} --outpu",
      "bytes": "",
      "requestedAtUtc": "2026-11-21T02:25:23.656Z",
      "observedSha256": ""
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[1]",
      "status": ":unavailable",
      "url": "https://www.enecho.meti.go.jp/statistics/electric_power/ep002/pdf/2024/0-2024.pdf",
      "label": "https://www.enecho.meti.go.jp/statistics/electric_power/ep002/pdf/2024/0-2024.pdf",
      "pinnedSha256": "8713a07fa999fa995d5ed6da00c7fa54dbeb45dded63d1de168e7f616fd8fdc5",
      "failureDetail": "Command failed: curl --fail --location --silent --show-error --max-time 120 --max-filesize 5242880 --user-agent global-energy-datoms-drift-monitor/1.0 --write-out %{http_code} %{url_effective} --outpu",
      "bytes": "",
      "requestedAtUtc": "2026-11-21T02:25:34.482Z",
      "observedSha256": ""
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[2]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[2]",
      "status": ":changed",
      "url": "https://ourworldindata.org/grapher/electricity-prod-source-stacked.csv",
      "label": "https://ourworldindata.org/grapher/electricity-prod-source-stacked.csv",
      "pinnedSha256": "80dffb079603b05e4095b48c0ba0d17d93f1f87865a2fb228ab1d4b6b1102824",
      "failureDetail": "",
      "bytes": "544028",
      "requestedAtUtc": "2026-11-21T02:25:34.671Z",
      "observedSha256": "3c1b33823486dfcb8f661ec3f64bb64a741ff460620f0efbb55545ed34fea97f"
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[3]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[3]",
      "status": ":not-configured",
      "url": "",
      "label": "Proportion of population with access to electricity (%)",
      "pinnedSha256": "da652f422202a5674cf7e65c5733fcb46e82f65fb4dfa2c320a0a11b3042b881",
      "failureDetail": "",
      "bytes": "",
      "requestedAtUtc": "2026-11-21T02:25:35.391Z",
      "observedSha256": ""
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[4]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[4]",
      "status": ":not-configured",
      "url": "",
      "label": "Renewable energy share in total final energy consumption (%)",
      "pinnedSha256": "f387ef0ecba7c14e7a84ae3c28a15289ea289489d6138e886a71e1744d3ac325",
      "failureDetail": "",
      "bytes": "",
      "requestedAtUtc": "2026-11-21T02:25:35.391Z",
      "observedSha256": ""
    }
  },
  {
    "objectApiName": "UpstreamDrift20261121ReportRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[5]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::docs/upstream-drift/2026-11-21.edn#:report/rows[5]",
      "status": ":changed",
      "url": "https://unstats.un.org/unsd/methodology/m49/overview/",
      "label": "https://unstats.un.org/unsd/methodology/m49/overview/",
      "pinnedSha256": "748f6ff7380c8a50ea9448f068b79e3a1ee31be63207249e8cc89bf1eb969d11",
      "failureDetail": "",
      "bytes": "1721575",
      "requestedAtUtc": "2026-11-21T02:25:35.391Z",
      "observedSha256": "b9048114f6e7f2abda83bf03d4263c9d7cd1bd7230e3d0461025ee7839a7a1fb"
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
          "name": "id",
          "ns": "report"
        },
        "upstream-drift"
      ],
      [
        {
          "$edn": "kw",
          "name": "generated-at-utc",
          "ns": "report"
        },
        "2026-11-21T02:25:41.105Z"
      ],
      [
        {
          "$edn": "kw",
          "name": "script",
          "ns": "report"
        },
        "bin/report-upstream-drift.cljk"
      ],
      [
        {
          "$edn": "kw",
          "name": "script-sha256",
          "ns": "report"
        },
        "73f8a7ea41b0ee105114af835fc5064af473b107cfe9792f3fe8e12a79d6e6bd"
      ],
      [
        {
          "$edn": "kw",
          "name": "locked-sources",
          "ns": "report"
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
                    "name": "repository"
                  },
                  "etzhayyim/jp.go.meti.enecho"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "revision"
                  },
                  "cc2d7e4f5400a1d6c06b6d8fa60345e37d8473b2"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "repository"
                  },
                  "etzhayyim/org.worldbank.api"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "revision"
                  },
                  "0869056d9baa7858c1da25e4e22324b7147cab05"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "repository"
                  },
                  "etzhayyim/org.ourworldindata"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "revision"
                  },
                  "c63c1aeaf654f125191b3ba25c01c4b78851dcef"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "repository"
                  },
                  "etzhayyim/org.un.unstats"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "revision"
                  },
                  "0bfe52c5e3296953d532327e163183cab7485f5e"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "rows",
          "ns": "report"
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
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "unavailable"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://www.enecho.meti.go.jp/statistics/total_energy/pdf/gaiyou2024fykaku.pdf"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "label"
                  },
                  "https://www.enecho.meti.go.jp/statistics/total_energy/pdf/gaiyou2024fykaku.pdf"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "pinned-sha256"
                  },
                  "bd6f33b998aa00897692cec5e90a3906b98935733edbdba0a472742f994f8d7f"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "failure-detail"
                  },
                  "Command failed: curl --fail --location --silent --show-error --max-time 120 --max-filesize 5242880 --user-agent global-energy-datoms-drift-monitor/1.0 --write-out %{http_code} %{url_effective} --outpu"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-at-utc"
                  },
                  "2026-11-21T02:25:23.656Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "unavailable"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://www.enecho.meti.go.jp/statistics/electric_power/ep002/pdf/2024/0-2024.pdf"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "label"
                  },
                  "https://www.enecho.meti.go.jp/statistics/electric_power/ep002/pdf/2024/0-2024.pdf"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "pinned-sha256"
                  },
                  "8713a07fa999fa995d5ed6da00c7fa54dbeb45dded63d1de168e7f616fd8fdc5"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "failure-detail"
                  },
                  "Command failed: curl --fail --location --silent --show-error --max-time 120 --max-filesize 5242880 --user-agent global-energy-datoms-drift-monitor/1.0 --write-out %{http_code} %{url_effective} --outpu"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-at-utc"
                  },
                  "2026-11-21T02:25:34.482Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "changed"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://ourworldindata.org/grapher/electricity-prod-source-stacked.csv"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "label"
                  },
                  "https://ourworldindata.org/grapher/electricity-prod-source-stacked.csv"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "pinned-sha256"
                  },
                  "80dffb079603b05e4095b48c0ba0d17d93f1f87865a2fb228ab1d4b6b1102824"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "observed-sha256"
                  },
                  "3c1b33823486dfcb8f661ec3f64bb64a741ff460620f0efbb55545ed34fea97f"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  544028
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-at-utc"
                  },
                  "2026-11-21T02:25:34.671Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "not-configured"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "label"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "pinned-sha256"
                  },
                  "da652f422202a5674cf7e65c5733fcb46e82f65fb4dfa2c320a0a11b3042b881"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-at-utc"
                  },
                  "2026-11-21T02:25:35.391Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "not-configured"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "label"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "pinned-sha256"
                  },
                  "f387ef0ecba7c14e7a84ae3c28a15289ea289489d6138e886a71e1744d3ac325"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  null
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-at-utc"
                  },
                  "2026-11-21T02:25:35.391Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "status"
                  },
                  {
                    "$edn": "kw",
                    "name": "changed"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/unsd/methodology/m49/overview/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "label"
                  },
                  "https://unstats.un.org/unsd/methodology/m49/overview/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "pinned-sha256"
                  },
                  "748f6ff7380c8a50ea9448f068b79e3a1ee31be63207249e8cc89bf1eb969d11"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "observed-sha256"
                  },
                  "b9048114f6e7f2abda83bf03d4263c9d7cd1bd7230e3d0461025ee7839a7a1fb"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  1721575
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "requested-at-utc"
                  },
                  "2026-11-21T02:25:35.391Z"
                ]
              ]
            }
          ]
        }
      ]
    ],
    "defaultNs": "report"
  }
] as const;
