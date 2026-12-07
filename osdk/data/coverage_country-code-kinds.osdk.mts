// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: coverage/country-code-kinds.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "coverage/country-code-kinds.edn",
  "sourceSha256": "f022fa26aa5782b2d9d2a1b4805fe62060739988e8c5f5386ff961ebccc89270",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CoverageCountryCodeKindsRecord",
  "CoverageCountryCodeKindsCountryCodeKindsRowsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":code",
    "keyKind": "keyword",
    "localName": "code",
    "osdkProperty": "code",
    "occurrences": 279
  },
  {
    "ednKey": ":country-code-kinds/counts",
    "keyKind": "keyword",
    "namespace": "country-code-kinds",
    "localName": "counts",
    "osdkProperty": "countryCodeKindsCounts",
    "occurrences": 1
  },
  {
    "ednKey": ":country-code-kinds/crosswalk",
    "keyKind": "keyword",
    "namespace": "country-code-kinds",
    "localName": "crosswalk",
    "osdkProperty": "countryCodeKindsCrosswalk",
    "occurrences": 1
  },
  {
    "ednKey": ":country-code-kinds/rows",
    "keyKind": "keyword",
    "namespace": "country-code-kinds",
    "localName": "rows",
    "osdkProperty": "countryCodeKindsRows",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.observation/source",
    "keyKind": "keyword",
    "namespace": "energy.observation",
    "localName": "source",
    "osdkProperty": "energyObservationSource",
    "occurrences": 279
  },
  {
    "ednKey": ":file",
    "keyKind": "keyword",
    "localName": "file",
    "osdkProperty": "file",
    "occurrences": 1
  },
  {
    "ednKey": ":geo/m49",
    "keyKind": "keyword",
    "namespace": "geo",
    "localName": "m49",
    "osdkProperty": "geoM49",
    "occurrences": 232
  },
  {
    "ednKey": ":in-m49-crosswalk",
    "keyKind": "keyword",
    "localName": "in-m49-crosswalk",
    "osdkProperty": "inM49Crosswalk",
    "occurrences": 1
  },
  {
    "ednKey": ":in-m49-crosswalk?",
    "keyKind": "keyword",
    "localName": "in-m49-crosswalk?",
    "osdkProperty": "inM49Crosswalk",
    "occurrences": 279
  },
  {
    "ednKey": ":not-in-m49-crosswalk",
    "keyKind": "keyword",
    "localName": "not-in-m49-crosswalk",
    "osdkProperty": "notInM49Crosswalk",
    "occurrences": 1
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 1
  },
  {
    "ednKey": ":revision",
    "keyKind": "keyword",
    "localName": "revision",
    "osdkProperty": "revision",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 1
  },
  {
    "ednKey": ":total",
    "keyKind": "keyword",
    "localName": "total",
    "osdkProperty": "total",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CoverageCountryCodeKindsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#root",
      "countryCodeKindsCrosswalk": "{\":repository\":\"cloud-itonami/app-itonami-org.un.unstats\",\":revision\":\"74dfcb69c3b0d98586afe4420c76d0d218e63089\",\":file\":\"derived/m49-iso3.edn\",\":sha256\":\"6cbbf0ce170f0cf0268becc3f5c9608c1b7d317c2c19b6915b085a28b634526b\"}",
      "countryCodeKindsCounts": "{\":total\":279,\":in-m49-crosswalk\":232,\":not-in-m49-crosswalk\":47}",
      "countryCodeKindsRows": "[{\":code\":\"ABW\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"533\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"AFE\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"AFG\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"004\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"AFW\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"AGO\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"024\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"AIA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"660\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"ALB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"008\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"AND\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"020\",\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"ARB\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"ARE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"784\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"ARG\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"032\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"ARM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"051\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"ASM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"016\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"ATG\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"028\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"AUS\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"036\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"AUT\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"040\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"AZE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"031\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BDI\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"108\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"BEL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"056\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BEN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"204\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"BES\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"535\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"BFA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"854\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"BGD\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"050\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BGR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"100\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"BHR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"048\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BHS\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"044\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BIH\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"070\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BLM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"652\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"BLR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"112\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"BLZ\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"084\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BMU\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"060\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BOL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"068\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BRA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"076\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BRB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"052\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BRN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"096\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BTN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"064\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"BWA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"072\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"CAF\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"140\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CAN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"124\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CEB\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"CHE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"756\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CHI\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"CHL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"152\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CHN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"156\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CIV\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"384\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CMR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"120\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"COD\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"180\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"COG\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"178\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"COK\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"184\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\"]},{\":code\":\"COL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"170\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"COM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"174\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CPV\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"132\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CRI\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"188\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CSS\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"CUB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"192\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CUW\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"531\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CYM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"136\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CYP\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"196\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"CZE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"203\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"DEU\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"276\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"DJI\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"262\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"DMA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"212\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"DNK\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"208\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"DOM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"214\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"DZA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"012\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"EAP\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"EAR\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"EAS\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"ECA\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"ECS\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"ECU\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"218\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"EGY\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"818\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"EMU\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"ERI\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"232\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"ESP\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"724\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"EST\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"233\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"ETH\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"231\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"EUU\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"FCV\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"FIN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"246\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"FJI\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"242\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"FLK\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"238\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"FRA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"250\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"FRO\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"234\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"FSM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"583\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GAB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"266\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GBR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"826\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GEO\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"268\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GGY\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"831\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"GHA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"288\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GIB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"292\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GIN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"324\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GLP\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"312\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"GMB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"270\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GNB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"624\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GNQ\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"226\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GRC\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"300\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GRD\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"308\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GRL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"304\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GTM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"320\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GUF\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"254\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"GUM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"316\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"GUY\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"328\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"HKG\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"344\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"HND\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"340\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"HPC\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"HRV\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"191\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"HTI\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"332\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"HUN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"348\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"IBD\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"IBT\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"IDA\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"IDB\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"IDN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"360\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"IDX\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"IMN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"833\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"IND\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"356\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"IRL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"372\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"IRN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"364\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"IRQ\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"368\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"ISL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"352\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"ISR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"376\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"ITA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"380\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"JAM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"388\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"JEY\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"832\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"JOR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"400\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"JPN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"392\",\":energy.observation/source\":[\":source/jp-go-meti-enecho\",\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"KAZ\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"398\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"KEN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"404\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"KGZ\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"417\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"KHM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"116\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"KIR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"296\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"KNA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"659\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"KOR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"410\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"KWT\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"414\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LAC\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"LAO\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"418\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LBN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"422\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LBR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"430\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LBY\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"434\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LCA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"662\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LCN\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"LDC\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"LIE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"438\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LKA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"144\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LMY\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"LSO\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"426\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LTE\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"LTU\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"440\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LUX\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"442\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"LVA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"428\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MAC\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"446\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MAF\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"663\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MAR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"504\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MCO\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"492\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MDA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"498\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MDG\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"450\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MDV\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"462\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MEA\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"MEX\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"484\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MHL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"584\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MIC\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"MKD\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"807\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MLI\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"466\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MLT\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"470\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MMR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"104\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MNA\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"MNE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"499\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MNG\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"496\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MNP\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"580\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MOZ\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"508\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MRT\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"478\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MSR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"500\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\"]},{\":code\":\"MTQ\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"474\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"MUS\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"480\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MWI\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"454\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MYS\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"458\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"MYT\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"175\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"NAC\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"NAM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"516\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"NCL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"540\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"NER\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"562\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"NGA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"566\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"NIC\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"558\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"NIU\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"570\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"NLD\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"528\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"NOR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"578\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"NPL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"524\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"NRU\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"520\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"NZL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"554\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"OED\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"OMN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"512\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"OSS\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"PAK\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"586\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PAN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"591\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PER\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"604\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PHL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"608\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PLW\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"585\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PNG\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"598\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"POL\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"616\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PRE\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"PRI\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"630\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PRK\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"408\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PRT\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"620\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PRY\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"600\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PSE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"275\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"PSS\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"PST\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"PYF\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"258\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"QAT\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"634\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"REU\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"638\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"ROU\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"642\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"RUS\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"643\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"RWA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"646\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SAS\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"SAU\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"682\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SDN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"729\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SEN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"686\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SGP\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"702\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SHN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"654\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"SLB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"090\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/worldbank-wdi\"]},{\":code\":\"SLE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"694\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SLV\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"222\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SMR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"674\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SOM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"706\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SPM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"666\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"SRB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"688\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SSA\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"SSD\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"728\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SSF\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"SST\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"STP\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"678\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SUR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"740\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SVK\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"703\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SVN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"705\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SWE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"752\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SWZ\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"748\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SXM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"534\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SYC\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"690\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"SYR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"760\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TCA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"796\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TCD\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"148\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TEA\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"TEC\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"TGO\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"768\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"THA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"764\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TJK\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"762\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TKM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"795\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TLA\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"TLS\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"626\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TMN\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"TON\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"776\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TSA\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"TSS\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"TTO\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"780\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TUN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"788\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TUR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"792\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TUV\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"798\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"TWN\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/our-world-in-data\"]},{\":code\":\"TZA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"834\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"UGA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"800\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"UKR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"804\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"URY\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"858\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"USA\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"840\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"UZB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"860\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"VCT\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"670\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"VEN\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"862\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"VGB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"092\",\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"VIR\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"850\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"VNM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"704\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"VUT\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"548\",\":energy.observation/source\":[\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"WLD\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"WLF\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"876\",\":energy.observation/source\":[\":source/un-sdg\"]},{\":code\":\"WSM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"882\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"XKX\",\":in-m49-crosswalk?\":false,\":energy.observation/source\":[\":source/worldbank-wdi\"]},{\":code\":\"YEM\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"887\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"ZAF\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"710\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"ZMB\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"894\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]},{\":code\":\"ZWE\",\":in-m49-crosswalk?\":true,\":geo/m49\":\"716\",\":energy.observation/source\":[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]}]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[0]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[0]",
      "code": "ABW",
      "inM49Crosswalk": true,
      "geoM49": "533",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[1]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[1]",
      "code": "AFE",
      "inM49Crosswalk": false,
      "geoM49": "",
      "energyObservationSource": "[\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[2]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[2]",
      "code": "AFG",
      "inM49Crosswalk": true,
      "geoM49": "004",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[3]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[3]",
      "code": "AFW",
      "inM49Crosswalk": false,
      "geoM49": "",
      "energyObservationSource": "[\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[4]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[4]",
      "code": "AGO",
      "inM49Crosswalk": true,
      "geoM49": "024",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[5]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[5]",
      "code": "AIA",
      "inM49Crosswalk": true,
      "geoM49": "660",
      "energyObservationSource": "[\":source/un-sdg\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[6]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[6]",
      "code": "ALB",
      "inM49Crosswalk": true,
      "geoM49": "008",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[7]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[7]",
      "code": "AND",
      "inM49Crosswalk": true,
      "geoM49": "020",
      "energyObservationSource": "[\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[8]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[8]",
      "code": "ARB",
      "inM49Crosswalk": false,
      "geoM49": "",
      "energyObservationSource": "[\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[9]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[9]",
      "code": "ARE",
      "inM49Crosswalk": true,
      "geoM49": "784",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[10]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[10]",
      "code": "ARG",
      "inM49Crosswalk": true,
      "geoM49": "032",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[11]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[11]",
      "code": "ARM",
      "inM49Crosswalk": true,
      "geoM49": "051",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[12]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[12]",
      "code": "ASM",
      "inM49Crosswalk": true,
      "geoM49": "016",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[13]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[13]",
      "code": "ATG",
      "inM49Crosswalk": true,
      "geoM49": "028",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[14]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[14]",
      "code": "AUS",
      "inM49Crosswalk": true,
      "geoM49": "036",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[15]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[15]",
      "code": "AUT",
      "inM49Crosswalk": true,
      "geoM49": "040",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[16]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[16]",
      "code": "AZE",
      "inM49Crosswalk": true,
      "geoM49": "031",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[17]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[17]",
      "code": "BDI",
      "inM49Crosswalk": true,
      "geoM49": "108",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[18]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[18]",
      "code": "BEL",
      "inM49Crosswalk": true,
      "geoM49": "056",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[19]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[19]",
      "code": "BEN",
      "inM49Crosswalk": true,
      "geoM49": "204",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[20]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[20]",
      "code": "BES",
      "inM49Crosswalk": true,
      "geoM49": "535",
      "energyObservationSource": "[\":source/un-sdg\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[21]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[21]",
      "code": "BFA",
      "inM49Crosswalk": true,
      "geoM49": "854",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[22]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[22]",
      "code": "BGD",
      "inM49Crosswalk": true,
      "geoM49": "050",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[23]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[23]",
      "code": "BGR",
      "inM49Crosswalk": true,
      "geoM49": "100",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[24]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[24]",
      "code": "BHR",
      "inM49Crosswalk": true,
      "geoM49": "048",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[25]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[25]",
      "code": "BHS",
      "inM49Crosswalk": true,
      "geoM49": "044",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[26]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[26]",
      "code": "BIH",
      "inM49Crosswalk": true,
      "geoM49": "070",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[27]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[27]",
      "code": "BLM",
      "inM49Crosswalk": true,
      "geoM49": "652",
      "energyObservationSource": "[\":source/un-sdg\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[28]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[28]",
      "code": "BLR",
      "inM49Crosswalk": true,
      "geoM49": "112",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[29]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[29]",
      "code": "BLZ",
      "inM49Crosswalk": true,
      "geoM49": "084",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[30]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[30]",
      "code": "BMU",
      "inM49Crosswalk": true,
      "geoM49": "060",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[31]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[31]",
      "code": "BOL",
      "inM49Crosswalk": true,
      "geoM49": "068",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[32]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[32]",
      "code": "BRA",
      "inM49Crosswalk": true,
      "geoM49": "076",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[33]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[33]",
      "code": "BRB",
      "inM49Crosswalk": true,
      "geoM49": "052",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[34]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[34]",
      "code": "BRN",
      "inM49Crosswalk": true,
      "geoM49": "096",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[35]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[35]",
      "code": "BTN",
      "inM49Crosswalk": true,
      "geoM49": "064",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[36]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[36]",
      "code": "BWA",
      "inM49Crosswalk": true,
      "geoM49": "072",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[37]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[37]",
      "code": "CAF",
      "inM49Crosswalk": true,
      "geoM49": "140",
      "energyObservationSource": "[\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[38]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[38]",
      "code": "CAN",
      "inM49Crosswalk": true,
      "geoM49": "124",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[39]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[39]",
      "code": "CEB",
      "inM49Crosswalk": false,
      "geoM49": "",
      "energyObservationSource": "[\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[40]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[40]",
      "code": "CHE",
      "inM49Crosswalk": true,
      "geoM49": "756",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[41]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[41]",
      "code": "CHI",
      "inM49Crosswalk": false,
      "geoM49": "",
      "energyObservationSource": "[\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[42]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[42]",
      "code": "CHL",
      "inM49Crosswalk": true,
      "geoM49": "152",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[43]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[43]",
      "code": "CHN",
      "inM49Crosswalk": true,
      "geoM49": "156",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[44]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[44]",
      "code": "CIV",
      "inM49Crosswalk": true,
      "geoM49": "384",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[45]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[45]",
      "code": "CMR",
      "inM49Crosswalk": true,
      "geoM49": "120",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[46]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[46]",
      "code": "COD",
      "inM49Crosswalk": true,
      "geoM49": "180",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[47]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[47]",
      "code": "COG",
      "inM49Crosswalk": true,
      "geoM49": "178",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[48]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[48]",
      "code": "COK",
      "inM49Crosswalk": true,
      "geoM49": "184",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\"]"
    }
  },
  {
    "objectApiName": "CoverageCountryCodeKindsCountryCodeKindsRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[49]",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn",
      "title": "cloud-itonami/app-itonami-global-energy-datoms::coverage/country-code-kinds.edn#:country-code-kinds/rows[49]",
      "code": "COL",
      "inM49Crosswalk": true,
      "geoM49": "170",
      "energyObservationSource": "[\":source/our-world-in-data\",\":source/un-sdg\",\":source/worldbank-wdi\"]"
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
          "ns": "country-code-kinds",
          "name": "crosswalk"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "repository"
              },
              "cloud-itonami/app-itonami-org.un.unstats"
            ],
            [
              {
                "$edn": "kw",
                "name": "revision"
              },
              "74dfcb69c3b0d98586afe4420c76d0d218e63089"
            ],
            [
              {
                "$edn": "kw",
                "name": "file"
              },
              "derived/m49-iso3.edn"
            ],
            [
              {
                "$edn": "kw",
                "name": "sha256"
              },
              "6cbbf0ce170f0cf0268becc3f5c9608c1b7d317c2c19b6915b085a28b634526b"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "country-code-kinds",
          "name": "counts"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "total"
              },
              279
            ],
            [
              {
                "$edn": "kw",
                "name": "in-m49-crosswalk"
              },
              232
            ],
            [
              {
                "$edn": "kw",
                "name": "not-in-m49-crosswalk"
              },
              47
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "country-code-kinds",
          "name": "rows"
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
                    "name": "code"
                  },
                  "ABW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "533"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "AFE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "AFG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "004"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "AFW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "AGO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "024"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "AIA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "660"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "ALB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "008"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "AND"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "020"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ARB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ARE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "784"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ARG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "032"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ARM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "051"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ASM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "016"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ATG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "028"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "AUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "036"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "AUT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "040"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "AZE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "031"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BDI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "108"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BEL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "056"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "204"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BES"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "535"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "BFA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "854"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BGD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "050"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BGR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "100"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BHR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "048"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BHS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "044"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BIH"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "070"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BLM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "652"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "BLR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "112"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BLZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "084"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BMU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "060"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BOL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "068"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "076"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BRB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "052"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BRN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "096"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BTN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "064"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "BWA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "072"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CAF"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "140"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CAN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "124"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CEB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CHE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "756"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CHI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CHL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "152"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "156"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CIV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "384"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CMR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "120"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "COD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "180"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "COG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "178"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "COK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "184"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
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
                    "name": "code"
                  },
                  "COL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "170"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "COM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "174"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CPV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "132"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CRI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "188"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CSS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CUB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "192"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CUW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "531"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CYM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "136"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CYP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "196"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "CZE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "203"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "DEU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "276"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "DJI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "262"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "DMA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "212"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "DNK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "208"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "DOM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "214"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "DZA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "012"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "EAP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "EAR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "EAS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ECA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ECS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ECU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "218"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "EGY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "818"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "EMU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ERI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "232"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ESP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "724"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "EST"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "233"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ETH"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "231"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "EUU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "FCV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "FIN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "246"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "FJI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "242"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "FLK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "238"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "FRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "250"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "FRO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "234"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "FSM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "583"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GAB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "266"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "826"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GEO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "268"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GGY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "831"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "GHA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "288"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GIB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "292"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GIN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "324"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GLP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "312"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "GMB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "270"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GNB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "624"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GNQ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "226"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GRC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "300"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GRD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "308"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GRL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "304"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GTM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "320"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GUF"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "254"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "GUM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "316"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "GUY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "328"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "HKG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "344"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "HND"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "340"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "HPC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "HRV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "191"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "HTI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "332"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "HUN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "348"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IBD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IBT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IDA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IDB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IDN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "360"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IDX"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IMN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "833"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IND"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "356"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IRL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "372"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IRN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "364"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "IRQ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "368"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ISL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "352"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ISR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "376"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ITA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "380"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "JAM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "388"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "JEY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "832"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "JOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "400"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "392"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "jp-go-meti-enecho"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "KAZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "398"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "KEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "404"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "KGZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "417"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "KHM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "116"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "KIR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "296"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "KNA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "659"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "KOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "410"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "KWT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "414"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LAC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LAO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "418"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LBN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "422"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "430"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LBY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "434"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LCA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "662"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LCN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LDC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LIE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "438"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LKA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "144"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LMY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LSO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "426"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LTE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LTU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "440"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LUX"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "442"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "LVA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "428"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MAC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "446"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MAF"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "663"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MAR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "504"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MCO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "492"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MDA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "498"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MDG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "450"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MDV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "462"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MEA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MEX"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "484"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MHL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "584"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MIC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MKD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "807"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MLI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "466"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MLT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "470"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MMR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "104"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MNA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MNE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "499"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MNG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "496"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MNP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "580"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MOZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "508"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MRT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "478"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MSR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "500"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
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
                    "name": "code"
                  },
                  "MTQ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "474"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "MUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "480"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MWI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "454"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MYS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "458"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "MYT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "175"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "NAC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NAM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "516"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NCL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "540"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NER"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "562"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NGA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "566"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NIC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "558"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NIU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "570"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "NLD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "528"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "578"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NPL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "524"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NRU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "520"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "NZL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "554"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "OED"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "OMN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "512"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "OSS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PAK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "586"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PAN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "591"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PER"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "604"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PHL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "608"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PLW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "585"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PNG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "598"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "POL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "616"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PRE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PRI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "630"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PRK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "408"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PRT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "620"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PRY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "600"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PSE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "275"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PSS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PST"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "PYF"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "258"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "QAT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "634"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "REU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "638"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "ROU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "642"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "RUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "643"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "RWA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "646"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SAS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SAU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "682"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SDN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "729"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "686"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SGP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "702"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "654"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "SLB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "090"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SLE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "694"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SLV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "222"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SMR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "674"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SOM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "706"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SPM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "666"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "SRB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "688"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SSA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SSD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "728"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SSF"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SST"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "STP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "678"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SUR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "740"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SVK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "703"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SVN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "705"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SWE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "752"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SWZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "748"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SXM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "534"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SYC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "690"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "SYR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "760"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TCA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "796"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TCD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "148"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TEA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TGO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "768"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "THA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "764"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TJK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "762"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TKM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "795"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TLA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TLS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "626"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TMN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TON"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "776"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TSA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TSS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TTO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "780"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TUN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "788"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TUR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "792"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TUV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "798"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "TWN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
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
                    "name": "code"
                  },
                  "TZA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "834"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "UGA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "800"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "UKR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "804"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "URY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "858"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "840"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "UZB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "860"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "VCT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "670"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "VEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "862"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "VGB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "092"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "VIR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "850"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "VNM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "704"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "VUT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "548"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "WLD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "WLF"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "876"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "WSM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "882"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "XKX"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  false
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "YEM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "887"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ZAF"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "710"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ZMB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "894"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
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
                    "name": "code"
                  },
                  "ZWE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "in-m49-crosswalk?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "716"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "energy.observation",
                    "name": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "our-world-in-data"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "un-sdg"
                      },
                      {
                        "$edn": "kw",
                        "ns": "source",
                        "name": "worldbank-wdi"
                      }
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
