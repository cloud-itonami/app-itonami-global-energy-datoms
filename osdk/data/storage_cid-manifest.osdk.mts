// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: storage/cid-manifest.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "storage/cid-manifest.edn",
  "sourceSha256": "83656294c5c6b5d87e2a65da127bd7bb2ba860443d2bc49bfd18f78612d0d1c6",
  "artifactKind": "manifest",
  "schemaKind": "manifest-spec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "StorageCidManifestRecord",
  "StorageCidManifestFilesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 11
  },
  {
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 12
  },
  {
    "ednKey": ":codec",
    "keyKind": "keyword",
    "localName": "codec",
    "osdkProperty": "codec",
    "occurrences": 1
  },
  {
    "ednKey": ":codec-code",
    "keyKind": "keyword",
    "localName": "codec-code",
    "osdkProperty": "codecCode",
    "occurrences": 1
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 1
  },
  {
    "ednKey": ":manifest/version",
    "keyKind": "keyword",
    "namespace": "manifest",
    "localName": "version",
    "osdkProperty": "manifestVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":multibase",
    "keyKind": "keyword",
    "localName": "multibase",
    "osdkProperty": "multibase",
    "occurrences": 1
  },
  {
    "ednKey": ":multihash",
    "keyKind": "keyword",
    "localName": "multihash",
    "osdkProperty": "multihash",
    "occurrences": 1
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 11
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 11
  },
  {
    "ednKey": ":version",
    "keyKind": "keyword",
    "localName": "version",
    "osdkProperty": "version",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "StorageCidManifestRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#root",
      "manifestVersion": 1,
      "cid": "{\":version\":1,\":codec\":\"raw\",\":codec-code\":85,\":multihash\":\"sha2-256\",\":multibase\":\"base32-lower-no-padding\"}",
      "files": "[{\":path\":\"data/datascript-tx.edn\",\":bytes\":394584,\":sha256\":\"d12340021d6bf43bde53ed7cf164399bdb266b4a0177051be34c0a909633a698\",\":cid\":\"bafkreigrenaaehll6q554u7nptywiom33mtgwsqbo4crxy2mbkijmm5gta\"},{\":path\":\"data/global-energy.kotoba.edn\",\":bytes\":789615,\":sha256\":\"724b1eec046474b7bb358e2ba1d73438972b8cb6fb754ff46eb11ff098315f26\",\":cid\":\"bafkreidsjmpoybdeos33wnmofoq5onbys4vyznx3ovh7i3vrd7yjqmk7ey\"},{\":path\":\"data/provenance.edn\",\":bytes\":773,\":sha256\":\"ba03d46d9720ef713c66768bce30b2f64b739d114add082ff94de0a37137147a\",\":cid\":\"bafkreif2apkg3fza55ytyztwrphdbmxwjnzz2ekk3uec76kn4crxcnyupi\"},{\":path\":\"data/quality-report.edn\",\":bytes\":562,\":sha256\":\"b8adb7237bd31f292ecc7e2240e5892a2cbb02840420e8e614040ada6c34212e\",\":cid\":\"bafkreifyvw3sg66td4us5td6ejaolcjkfs5qfbaeeduomfaeblngynbbfy\"},{\":path\":\"data/series/worldbank-wdi-2000-2023.datascript-tx.edn\",\":bytes\":3827958,\":sha256\":\"c0b25062282dedc85af3bfc6601c263a29269993b2ac0734576c43858ffede73\",\":cid\":\"bafkreigawjigekbn5xefv457yzqbyjr2fetjte5svqdtiv3miocy77w6om\"},{\":path\":\"data/series/worldbank-wdi-2000-2023.kotoba.edn\",\":bytes\":7771289,\":sha256\":\"5e4218ecc5dcaf35b0d9822b77662234e7343c4316ed96729997f677ec3115d1\",\":cid\":\"bafkreic6iimozro4v423bwmcfn3wmiru442dyqyw5wlhfgmx6z36ymiv2e\"},{\":path\":\"data/series/quality-report.edn\",\":bytes\":709,\":sha256\":\"78e8d0d82006d028f8b4fa52f597eefd2242107b3c985e5cd1b6d9fe1bf1d354\",\":cid\":\"bafkreidy5dinqiag2auprnh2kl2zp3x5ejbba6z4tbpfzunw3h7bx4otkq\"},{\":path\":\"data/series/owid-electricity-1920-2025.datascript-tx.edn\",\":bytes\":4473027,\":sha256\":\"9f140dbd22f5f819d9dddc84a7575019638e4db62d287494c79f79facb028c31\",\":cid\":\"bafkreie7cqg32ixv7am5txo4qstvouazmohe3nrnfb2jjr47ph5mwaumge\"},{\":path\":\"data/series/owid-electricity-1920-2025.kotoba.edn\",\":bytes\":10328041,\":sha256\":\"4c4c35ca9d3ba88e0d7ca95385c82db5fe9bad3499535086f645dfe26bd6b0cc\",\":cid\":\"bafkreicmjq24vhj3vcha27fjkoc4qlnv72n22nezkniin5sf37rgxvvqzq\"},{\":path\":\"data/series/owid-electricity-1920-2025.quality-report.edn\",\":bytes\":955,\":sha256\":\"a838b405d0224e007cc51a1d7ec7298cb771c486aa6a812cf4dab262d650cebc\",\":cid\":\"bafkreifihc2alubcjyahzri2dv7mokmmw5y4jbvknkasz5g2wjrnmugoxq\"},{\":path\":\"schema/energy.edn\",\":bytes\":1265,\":sha256\":\"5fe2b5d0cf978eb0defbe335d8d26190f13720089485a5b37b778bdc4b95f4dc\",\":cid\":\"bafkreic74k25bt4xr2yn567dgxmneymq6e3saceuqws3g63xrpoexfpu3q\"}]"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[0]",
      "path": "data/datascript-tx.edn",
      "bytes": 394584,
      "sha256": "d12340021d6bf43bde53ed7cf164399bdb266b4a0177051be34c0a909633a698",
      "cid": "bafkreigrenaaehll6q554u7nptywiom33mtgwsqbo4crxy2mbkijmm5gta"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[1]",
      "path": "data/global-energy.kotoba.edn",
      "bytes": 789615,
      "sha256": "724b1eec046474b7bb358e2ba1d73438972b8cb6fb754ff46eb11ff098315f26",
      "cid": "bafkreidsjmpoybdeos33wnmofoq5onbys4vyznx3ovh7i3vrd7yjqmk7ey"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[2]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[2]",
      "path": "data/provenance.edn",
      "bytes": 773,
      "sha256": "ba03d46d9720ef713c66768bce30b2f64b739d114add082ff94de0a37137147a",
      "cid": "bafkreif2apkg3fza55ytyztwrphdbmxwjnzz2ekk3uec76kn4crxcnyupi"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[3]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[3]",
      "path": "data/quality-report.edn",
      "bytes": 562,
      "sha256": "b8adb7237bd31f292ecc7e2240e5892a2cbb02840420e8e614040ada6c34212e",
      "cid": "bafkreifyvw3sg66td4us5td6ejaolcjkfs5qfbaeeduomfaeblngynbbfy"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[4]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[4]",
      "path": "data/series/worldbank-wdi-2000-2023.datascript-tx.edn",
      "bytes": 3827958,
      "sha256": "c0b25062282dedc85af3bfc6601c263a29269993b2ac0734576c43858ffede73",
      "cid": "bafkreigawjigekbn5xefv457yzqbyjr2fetjte5svqdtiv3miocy77w6om"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[5]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[5]",
      "path": "data/series/worldbank-wdi-2000-2023.kotoba.edn",
      "bytes": 7771289,
      "sha256": "5e4218ecc5dcaf35b0d9822b77662234e7343c4316ed96729997f677ec3115d1",
      "cid": "bafkreic6iimozro4v423bwmcfn3wmiru442dyqyw5wlhfgmx6z36ymiv2e"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[6]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[6]",
      "path": "data/series/quality-report.edn",
      "bytes": 709,
      "sha256": "78e8d0d82006d028f8b4fa52f597eefd2242107b3c985e5cd1b6d9fe1bf1d354",
      "cid": "bafkreidy5dinqiag2auprnh2kl2zp3x5ejbba6z4tbpfzunw3h7bx4otkq"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[7]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[7]",
      "path": "data/series/owid-electricity-1920-2025.datascript-tx.edn",
      "bytes": 4473027,
      "sha256": "9f140dbd22f5f819d9dddc84a7575019638e4db62d287494c79f79facb028c31",
      "cid": "bafkreie7cqg32ixv7am5txo4qstvouazmohe3nrnfb2jjr47ph5mwaumge"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[8]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[8]",
      "path": "data/series/owid-electricity-1920-2025.kotoba.edn",
      "bytes": 10328041,
      "sha256": "4c4c35ca9d3ba88e0d7ca95385c82db5fe9bad3499535086f645dfe26bd6b0cc",
      "cid": "bafkreicmjq24vhj3vcha27fjkoc4qlnv72n22nezkniin5sf37rgxvvqzq"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[9]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[9]",
      "path": "data/series/owid-electricity-1920-2025.quality-report.edn",
      "bytes": 955,
      "sha256": "a838b405d0224e007cc51a1d7ec7298cb771c486aa6a812cf4dab262d650cebc",
      "cid": "bafkreifihc2alubcjyahzri2dv7mokmmw5y4jbvknkasz5g2wjrnmugoxq"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[10]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::storage/cid-manifest.edn#:files[10]",
      "path": "schema/energy.edn",
      "bytes": 1265,
      "sha256": "5fe2b5d0cf978eb0defbe335d8d26190f13720089485a5b37b778bdc4b95f4dc",
      "cid": "bafkreic74k25bt4xr2yn567dgxmneymq6e3saceuqws3g63xrpoexfpu3q"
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
          "ns": "manifest",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "cid"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "version"
              },
              1
            ],
            [
              {
                "$edn": "kw",
                "name": "codec"
              },
              "raw"
            ],
            [
              {
                "$edn": "kw",
                "name": "codec-code"
              },
              85
            ],
            [
              {
                "$edn": "kw",
                "name": "multihash"
              },
              "sha2-256"
            ],
            [
              {
                "$edn": "kw",
                "name": "multibase"
              },
              "base32-lower-no-padding"
            ]
          ]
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
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/datascript-tx.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  394584
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "d12340021d6bf43bde53ed7cf164399bdb266b4a0177051be34c0a909633a698"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreigrenaaehll6q554u7nptywiom33mtgwsqbo4crxy2mbkijmm5gta"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/global-energy.kotoba.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  789615
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "724b1eec046474b7bb358e2ba1d73438972b8cb6fb754ff46eb11ff098315f26"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreidsjmpoybdeos33wnmofoq5onbys4vyznx3ovh7i3vrd7yjqmk7ey"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/provenance.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  773
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "ba03d46d9720ef713c66768bce30b2f64b739d114add082ff94de0a37137147a"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreif2apkg3fza55ytyztwrphdbmxwjnzz2ekk3uec76kn4crxcnyupi"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/quality-report.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  562
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "b8adb7237bd31f292ecc7e2240e5892a2cbb02840420e8e614040ada6c34212e"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreifyvw3sg66td4us5td6ejaolcjkfs5qfbaeeduomfaeblngynbbfy"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/series/worldbank-wdi-2000-2023.datascript-tx.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  3827958
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "c0b25062282dedc85af3bfc6601c263a29269993b2ac0734576c43858ffede73"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreigawjigekbn5xefv457yzqbyjr2fetjte5svqdtiv3miocy77w6om"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/series/worldbank-wdi-2000-2023.kotoba.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  7771289
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "5e4218ecc5dcaf35b0d9822b77662234e7343c4316ed96729997f677ec3115d1"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreic6iimozro4v423bwmcfn3wmiru442dyqyw5wlhfgmx6z36ymiv2e"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/series/quality-report.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  709
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "78e8d0d82006d028f8b4fa52f597eefd2242107b3c985e5cd1b6d9fe1bf1d354"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreidy5dinqiag2auprnh2kl2zp3x5ejbba6z4tbpfzunw3h7bx4otkq"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/series/owid-electricity-1920-2025.datascript-tx.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4473027
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "9f140dbd22f5f819d9dddc84a7575019638e4db62d287494c79f79facb028c31"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreie7cqg32ixv7am5txo4qstvouazmohe3nrnfb2jjr47ph5mwaumge"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/series/owid-electricity-1920-2025.kotoba.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  10328041
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "4c4c35ca9d3ba88e0d7ca95385c82db5fe9bad3499535086f645dfe26bd6b0cc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreicmjq24vhj3vcha27fjkoc4qlnv72n22nezkniin5sf37rgxvvqzq"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/series/owid-electricity-1920-2025.quality-report.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  955
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "a838b405d0224e007cc51a1d7ec7298cb771c486aa6a812cf4dab262d650cebc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreifihc2alubcjyahzri2dv7mokmmw5y4jbvknkasz5g2wjrnmugoxq"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "schema/energy.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  1265
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "5fe2b5d0cf978eb0defbe335d8d26190f13720089485a5b37b778bdc4b95f4dc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreic74k25bt4xr2yn567dgxmneymq6e3saceuqws3g63xrpoexfpu3q"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
