import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { checkPackaging } from "./verify-packaging-gate.mts";

const repo = path.resolve(import.meta.dirname, "..");
const ids = ["worldbank-wdi", "our-world-in-data", "jp-go-meti-enecho", "un-sdg", "un-m49-overview"];
const row = (id: string, state = "confirmed", licence = "Example 1.0", page = "https://example.test/licence") =>
  `| \`:source/${id}\` | \`example/repo\` | ${state} | ${licence} | ${page} |`;
const status = (rows: string[], decision = "approved 2026-12-25") =>
  `# Data licenses status\n\nOwner/Legal decision: ${decision}\n\n| source id | repository | state | licence | page |\n|---|---|---|---|---|\n${rows.join("\n")}\n`;

/** A root the gate accepts, with files replaced (or removed, when null). */
function root(files: Record<string, string | null> = {}): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "packaging-gate-"));
  const all: Record<string, string | null> = {
    LICENSE: "Example licence text\n",
    "README.md": "# example\n",
    "data/provenance.edn": fs.readFileSync(path.join(repo, "data/provenance.edn"), "utf8"),
    "docs/DATA-LICENSES-STATUS.md": status(ids.map((id) => row(id))),
    ...files,
  };
  for (const [rel, text] of Object.entries(all)) {
    if (text === null) continue;
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  }
  return dir;
}

test("positive control: a decided, fully confirmed repository passes", () => {
  assert.deepEqual(checkPackaging(root()), { ok: true, causes: [], sources: ids });
});

test("this repository is on hold, says so, and the command exits 1", () => {
  const result = checkPackaging(repo);
  assert.deepEqual(result.sources, ids);
  if (result.ok) return; // the owner's decision has landed; the cases below still hold
  assert.ok(!result.causes.some((c) => c.startsWith("ZB14-041")), "the README carries both notices");
  const run = spawnSync(process.execPath, [path.join(repo, "bin/verify-packaging-gate.mts"), repo], { encoding: "utf8" });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /PACKAGING GATE FAILED/);
});

test("a LICENSE file alone does not open the gate", () => {
  const current = fs.readFileSync(path.join(repo, "docs/DATA-LICENSES-STATUS.md"), "utf8");
  if (checkPackaging(repo).ok) return;
  assert.equal(checkPackaging(root({ "docs/DATA-LICENSES-STATUS.md": current })).ok, false);
});

const refused: Record<string, Record<string, string | null>> = {
  "no LICENSE": { LICENSE: null },
  "empty LICENSE": { LICENSE: " \n" },
  "no status file": { "docs/DATA-LICENSES-STATUS.md": null },
  "decision pending": { "docs/DATA-LICENSES-STATUS.md": status(ids.map((id) => row(id)), "pending (item #121 / D2)") },
  "decision without a date": { "docs/DATA-LICENSES-STATUS.md": status(ids.map((id) => row(id)), "approved") },
  "a source without a row": { "docs/DATA-LICENSES-STATUS.md": status(ids.slice(1).map((id) => row(id))) },
  "a source with two rows": { "docs/DATA-LICENSES-STATUS.md": status([...ids, ids[0]].map((id) => row(id))) },
  "no provenance": { "data/provenance.edn": null },
  "provenance without sources": { "data/provenance.edn": "{:sources []}" },
  "a new source nobody inventoried": { "data/provenance.edn": "{:sources [#:source{:id :source/worldbank-wdi} #:source{:id :source/new-one}]}" },
};
for (const id of ids) {
  const except = (r: string) => ({ "docs/DATA-LICENSES-STATUS.md": status(ids.map((x) => (x === id ? r : row(x)))) });
  refused[`${id} unconfirmed`] = except(row(id, "unconfirmed"));
  refused[`${id} "not confirmed"`] = except(row(id, "not confirmed"));
  refused[`${id} without a licence name`] = except(row(id, "confirmed", ""));
  refused[`${id} without a page`] = except(row(id, "confirmed", "Example 1.0", "seen somewhere"));
}
for (const [name, files] of Object.entries(refused)) {
  test(`refused: ${name}`, () => {
    const result = checkPackaging(root(files));
    assert.equal(result.ok, false);
    assert.ok(result.causes.some((c) => c.startsWith("ZB14-012")));
    assert.ok(result.causes.some((c) => c.includes("license-pending")), "a closed gate needs the README notices");
  });
}
