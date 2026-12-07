// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-energy-datoms :: schema/energy.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-energy-datoms",
  "relativePath": "schema/energy.edn",
  "sourceSha256": "5fe2b5d0cf978eb0defbe335d8d26190f13720089485a5b37b778bdc4b95f4dc",
  "artifactKind": "data-record",
  "schemaKind": "datascript-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:45:07.223Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ConnectivityRecord",
  "CountryRecord",
  "DemographyRecord",
  "EconomyRecord",
  "EnergyRecord",
  "EnergyAccessRecord",
  "EnergyElectricityRecord",
  "EnergyFinalRecord",
  "EnergyObservationRecord",
  "GeoRecord",
  "HealthRecord"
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
    "ednKey": ":country/iso3",
    "keyKind": "keyword",
    "namespace": "country",
    "localName": "iso3",
    "osdkProperty": "countryIso3",
    "occurrences": 1
  },
  {
    "ednKey": ":country/name",
    "keyKind": "keyword",
    "namespace": "country",
    "localName": "name",
    "osdkProperty": "countryName",
    "occurrences": 1
  },
  {
    "ednKey": ":db/index",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "index",
    "osdkProperty": "dbIndex",
    "occurrences": 7
  },
  {
    "ednKey": ":db/unique",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "unique",
    "osdkProperty": "dbUnique",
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
    "ednKey": ":energy.access/electricity-percent",
    "keyKind": "keyword",
    "namespace": "energy.access",
    "localName": "electricity-percent",
    "osdkProperty": "energyAccessElectricityPercent",
    "occurrences": 1
  },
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
    "ednKey": ":energy.electricity/fossil-share-percent",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "fossil-share-percent",
    "osdkProperty": "energyElectricityFossilSharePercent",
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
    "ednKey": ":energy.electricity/generation-100m-kwh",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "generation-100m-kwh",
    "osdkProperty": "energyElectricityGeneration100mKwh",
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
    "ednKey": ":energy.electricity/non-fossil-share-percent",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "non-fossil-share-percent",
    "osdkProperty": "energyElectricityNonFossilSharePercent",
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
    "ednKey": ":energy.electricity/renewable-share-percent",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "renewable-share-percent",
    "osdkProperty": "energyElectricityRenewableSharePercent",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.electricity/renewables-including-hydro-share-percent",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "renewables-including-hydro-share-percent",
    "osdkProperty": "energyElectricityRenewablesIncludingHydroSharePercent",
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
    "ednKey": ":energy.electricity/thermal-excluding-biomass-share-percent",
    "keyKind": "keyword",
    "namespace": "energy.electricity",
    "localName": "thermal-excluding-biomass-share-percent",
    "osdkProperty": "energyElectricityThermalExcludingBiomassSharePercent",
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
    "ednKey": ":energy.final/consumption-pj",
    "keyKind": "keyword",
    "namespace": "energy.final",
    "localName": "consumption-pj",
    "osdkProperty": "energyFinalConsumptionPj",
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
    "ednKey": ":energy.observation/id",
    "keyKind": "keyword",
    "namespace": "energy.observation",
    "localName": "id",
    "osdkProperty": "energyObservationId",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.observation/release",
    "keyKind": "keyword",
    "namespace": "energy.observation",
    "localName": "release",
    "osdkProperty": "energyObservationRelease",
    "occurrences": 1
  },
  {
    "ednKey": ":energy.observation/source",
    "keyKind": "keyword",
    "namespace": "energy.observation",
    "localName": "source",
    "osdkProperty": "energyObservationSource",
    "occurrences": 1
  },
  {
    "ednKey": ":energy/year",
    "keyKind": "keyword",
    "namespace": "energy",
    "localName": "year",
    "osdkProperty": "energyYear",
    "occurrences": 1
  },
  {
    "ednKey": ":geo/crosswalk-source",
    "keyKind": "keyword",
    "namespace": "geo",
    "localName": "crosswalk-source",
    "osdkProperty": "geoCrosswalkSource",
    "occurrences": 1
  },
  {
    "ednKey": ":geo/m49",
    "keyKind": "keyword",
    "namespace": "geo",
    "localName": "m49",
    "osdkProperty": "geoM49",
    "occurrences": 1
  },
  {
    "ednKey": ":health/life-expectancy-at-birth-years",
    "keyKind": "keyword",
    "namespace": "health",
    "localName": "life-expectancy-at-birth-years",
    "osdkProperty": "healthLifeExpectancyAtBirthYears",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ConnectivityRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:connectivity",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "connectivity (1 attributes)"
    }
  },
  {
    "objectApiName": "CountryRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:country",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "country (2 attributes)"
    }
  },
  {
    "objectApiName": "DemographyRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:demography",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "demography (1 attributes)"
    }
  },
  {
    "objectApiName": "EconomyRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:economy",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "economy (1 attributes)"
    }
  },
  {
    "objectApiName": "EnergyRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:energy",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "energy (1 attributes)"
    }
  },
  {
    "objectApiName": "EnergyAccessRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:energy.access",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "energy.access (1 attributes)"
    }
  },
  {
    "objectApiName": "EnergyElectricityRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:energy.electricity",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "energy.electricity (16 attributes)"
    }
  },
  {
    "objectApiName": "EnergyFinalRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:energy.final",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "energy.final (2 attributes)"
    }
  },
  {
    "objectApiName": "EnergyObservationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:energy.observation",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "energy.observation (3 attributes)"
    }
  },
  {
    "objectApiName": "GeoRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:geo",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "geo (2 attributes)"
    }
  },
  {
    "objectApiName": "HealthRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn#datascript:health",
      "artifactId": "cloud-itonami/app-itonami-global-energy-datoms::schema/energy.edn",
      "title": "health (1 attributes)"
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
          "ns": "energy.observation",
          "name": "id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.observation",
          "name": "source"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.observation",
          "name": "release"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "country",
          "name": "iso3"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "country",
          "name": "name"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "geo",
          "name": "m49"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "geo",
          "name": "crosswalk-source"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy",
          "name": "year"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "renewable-share-percent"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "fossil-share-percent"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "nuclear-share-percent"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.final",
          "name": "renewable-share-percent"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "solar-twh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "wind-twh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "hydropower-twh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "nuclear-twh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "coal-twh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "gas-twh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "oil-twh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "bioenergy-twh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "other-renewables-twh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.final",
          "name": "consumption-pj"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "generation-100m-kwh"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "thermal-excluding-biomass-share-percent"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "non-fossil-share-percent"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.electricity",
          "name": "renewables-including-hydro-share-percent"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "energy.access",
          "name": "electricity-percent"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "demography",
          "name": "population-total"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "economy",
          "name": "gdp-per-capita-current-usd"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "health",
          "name": "life-expectancy-at-birth-years"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "connectivity",
          "name": "internet-users-percent"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ]
    ]
  }
] as const;
