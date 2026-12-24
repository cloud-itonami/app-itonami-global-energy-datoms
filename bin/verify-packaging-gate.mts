// ZB14-012/041 (AWAI-4175): fail-closed packaging / public-distribution gate.
// usage: node bin/verify-packaging-gate.mts [root]
//
// Exit 0 only when all of these hold; anything missing or unreadable refuses:
//  - LICENSE exists and has text;
//  - docs/DATA-LICENSES-STATUS.md records the owner/Legal decision as approved, with a date;
//  - that file has exactly one row for every source in data/provenance.edn, and each row
//    says `confirmed`, names the licence and gives the https page it was read from.
// Adding a LICENSE file alone does not open the gate.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export interface GateResult {
  ok: boolean;
  causes: string[];
  sources: string[];
}

const read = (root: string, rel: string): string | null => {
  try {
    return fs.readFileSync(path.join(root, rel), "utf8");
  } catch {
    return null;
  }
};

export function checkPackaging(root: string): GateResult {
  const causes: string[] = [];

  const provenance = read(root, "data/provenance.edn");
  const sources = [...new Set([...(provenance ?? "").matchAll(/:source\/id\s+:source\/([a-z0-9-]+)|:id\s+:source\/([a-z0-9-]+)/g)].map((m) => m[1] ?? m[2]))];
  if (sources.length === 0) causes.push("ZB14-012: data/provenance.edn names no source; cannot inventory licences");

  if (!(read(root, "LICENSE") ?? "").trim()) causes.push("ZB14-012: LICENSE is missing or empty");

  const status = read(root, "docs/DATA-LICENSES-STATUS.md") ?? "";
  if (!/^Owner\/Legal decision: approved \d{4}-\d{2}-\d{2}\b/m.test(status))
    causes.push("ZB14-012: docs/DATA-LICENSES-STATUS.md records no approved owner/Legal decision with a date");

  const rows = status.split("\n").filter((l) => l.startsWith("|")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
  for (const id of sources) {
    const mine = rows.filter((r) => r[0] === `\`:source/${id}\``);
    if (mine.length !== 1) {
      causes.push(`ZB14-012: :source/${id} has ${mine.length} rows in docs/DATA-LICENSES-STATUS.md, expected 1`);
      continue;
    }
    const [, , state = "", licence = "", page = ""] = mine[0];
    if (state !== "confirmed" || !licence || !/^https:\/\/\S+$/.test(page))
      causes.push(`ZB14-012: licence of :source/${id} is not confirmed (state "${state}")`);
  }

  // While the gate is closed the README has to say so.
  if (causes.length > 0) {
    const readme = read(root, "README.md") ?? "";
    for (const notice of ["license-pending", "packaging-on-hold"])
      if (!readme.includes(notice)) causes.push(`ZB14-041: README.md lacks the ${notice} notice`);
  }
  return { ok: causes.length === 0, causes, sources };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = checkPackaging(process.argv[2] ?? ".");
  if (!result.ok) {
    console.error("PACKAGING GATE FAILED (fail-closed):");
    for (const cause of result.causes) console.error(` - ${cause}`);
    process.exit(1);
  }
  console.log(`packaging gate ok: LICENSE present and ${result.sources.length} sources confirmed`);
}
