# Data licenses status (ZB14-012/041)

Owner/Legal decision: pending (item #121 / D2)

This file grants no license and asserts no redistribution right. While the
decision is pending, packaging and public distribution are on hold (see
`README.md`, license-pending / packaging-on-hold) and
`node bin/verify-packaging-gate.mts` refuses them fail-closed.

The projection under `data/` derives from the five sources recorded in
`data/provenance.edn`. The gate reads this table: a row counts only when its
state is exactly `confirmed`, with a licence and the page it was read from.

| source id | repository (provenance) | state | licence | page |
|---|---|---|---|---|
| `:source/worldbank-wdi` | `cloud-itonami/app-itonami-org.worldbank.api` | unconfirmed | not read: the page for dataset terms now leads to the general site terms | https://www.worldbank.org/ext/en/legal/terms-conditions |
| `:source/our-world-in-data` | `cloud-itonami/app-itonami-org.ourworldindata` | unconfirmed | CC BY 4.0 for what OWID produced; third-party data keeps its own terms | https://raw.githubusercontent.com/owid/energy-data/master/README.md |
| `:source/jp-go-meti-enecho` | `etzhayyim/jp.go.meti.enecho` | unconfirmed | not read: the site answers HTTP 403 to automated requests | https://www.enecho.meti.go.jp/about/link/ |
| `:source/un-sdg` | `cloud-itonami/app-itonami-org.un.unstats` | unconfirmed | UN site terms: personal, non-commercial use, no right to resell or redistribute | https://www.un.org/en/about-us/terms-of-use |
| `:source/un-m49-overview` | `cloud-itonami/app-itonami-org.un.unstats` | unconfirmed | UN site terms: personal, non-commercial use, no right to resell or redistribute | https://www.un.org/en/about-us/terms-of-use |

## What the pages say (read 2026-12-25)

SHA-256 is of the page as fetched. This is a reading, not legal advice.

- **World Bank**: the general terms say the Data Catalog datasets have their own
  terms ("Terms of Use for Datasets"), but that link now leads back to the
  general terms, and the summary page answers 403. For material without its own
  terms the general terms allow non-commercial use only.
  `c534067add5e892b5f8a51a4f8a84a7d1f5d6ec51310e1ad3b26f8ec3410de19`
- **Our World in Data** (energy-data README): "completely open access under the
  Creative Commons BY license", but "the data produced by third parties … is
  subject to the license terms from the original third-party authors". Which
  third parties are behind the columns used here still has to be listed.
  `30d167c34d76c21b4434c27a170a6540152937bb7f2d0aaca20bf6f8b47ca4b6`
- **METI / ANRE**: not read. HTTP 403 on 2026-11-21 and again on 2026-12-25; a
  person has to open the page.
- **UN SDG and UN M49**: the UN site terms allow downloads "for the User's
  personal, non-commercial use, without any right to resell or redistribute
  them or to compile or create derivative works therefrom", subject to more
  specific terms.
  `34864ad6ce5c71b7efad24ba0b3c96afb176701c95eb560a5e9fe1c8654667cc`
  UNdata, a different UN service, allows copying and further distribution with
  citation (`1ed8d90b955942fe7492335c1b718e55c28fc3bd553a3b222af4bc957a281e78`,
  https://data.un.org/Host.aspx?Content=UNdataUse). The data here came from
  unstats.un.org, not from UNdata. **This is the strictest of the five and the
  one that could forbid the present public repository, not only packaging.**

What would close this: an owner/Legal decision (item #121 / D2) per source,
written here as `Owner/Legal decision: approved YYYY-MM-DD` with every row
`confirmed`, plus a `LICENSE` committed on that basis. Do not add a `LICENSE`
speculatively; it does not open the gate.
