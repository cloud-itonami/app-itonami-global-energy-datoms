// EDN <-> OSDK (.osdk.mts) parity gate for dual-maintenance mode.
//
// The .edn files stay canonical. For every git-tracked EDN data file this
// script parses the .edn, loads its generated osdk/data/*.osdk.mts module and
// checks, losslessly:
//   1. canonical EDN of the source == CANONICAL_EDN_FORMS in the module
//   2. SOURCE_METADATA.sourceSha256 == sha256 of the current .edn bytes
//   3. every EDN key appears in EDN_KEY_MAPPING
//   4. tagged-literal count matches EDN_TAGGED_VALUES
//   5. OSDK_SEED_RECORDS are well-formed
// It also fails when a tracked EDN data file has no module (coverage) or a
// module points at an .edn that no longer exists (orphan).
//
// Deferred large files: a tracked EDN data file above the generator's 2 MiB
// ceiling (DEFERRED_LARGE_BYTES) has no module on purpose, because its
// generated .osdk.mts would be 4-7x the EDN size (16-66 MB each here). It is
// still parsed, so it counts as parseable, and is reported as DEFER, not PASS.
// A file at or below the ceiling with no module is a coverage FAIL.
//
// Run: pnpm osdk:parity   (Node >= 22.18, no install needed)
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  canonicalEdnHash,
  diffCanonicalEdn,
  inspectEdnStructure,
  parseEdnAll,
  type EdnValue,
} from "./tools/edn-parser.mts";

const OSDK_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(OSDK_DIR, "..");
const DATA_DIR = join(OSDK_DIR, "data");

// Same exclusion contract as the generator (Kanji #655 exclusions.mts):
// Clojure toolchain configs are not data; sensitive and GFTD/MITHRIL paths are never read.
const TOOLCHAIN_EDN = new Set([
  "deps.edn", "nbb.edn", "bb.edn", "shadow-cljs.edn", "shadow-tests.edn", "shadow-release.edn",
  "squint.edn", "cljk-origin.edn", "deps-lock.edn", "amu-deps-lock.edn", "kotoba.lock.edn",
  "sources.lock.edn", "compiler-pin.edn", "kotoba-harness.pin.edn", "kotoba-lang.pin.edn",
]);
const SENSITIVE_RE =
  /(^|[._-])(secrets?|credentials?|apikey|api-key|private-key|keystore|passwd|tokens?)\.edn$|^secrets?\.edn$/i;
const SENSITIVE_DIR_RE = /^(secrets|\.secrets|credentials|private-keys)$/i;
const FORBIDDEN_RE = /gftd|mithril/i;

function excludedReason(rel: string): string | undefined {
  if (FORBIDDEN_RE.test(rel)) return "forbidden-org";
  if (SENSITIVE_RE.test(basename(rel)) || rel.split("/").some((p) => SENSITIVE_DIR_RE.test(p))) return "sensitive-file";
  if (TOOLCHAIN_EDN.has(basename(rel))) return "toolchain-config";
  return undefined;
}

interface OsdkDataModule {
  SOURCE_METADATA?: { relativePath?: string; sourceSha256?: string; dualMaintenanceMode?: string };
  EDN_KEY_MAPPING?: ReadonlyArray<{ ednKey: string }>;
  EDN_TAGGED_VALUES?: readonly unknown[];
  OSDK_SEED_RECORDS?: ReadonlyArray<{ objectApiName?: unknown; record?: { recordId?: unknown } }>;
  CANONICAL_EDN_FORMS?: readonly EdnValue[];
}

// Same ceiling the generator was run with (maxFileBytes = 2 MiB, Kanji #655 Phase 1 deferral).
const DEFERRED_LARGE_BYTES = 2 * 1024 * 1024;

const sha256 = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");

// Only git-tracked files are in scope (.sources/ and .joins/ checkouts are untracked).
const tracked = execFileSync("git", ["-C", REPO_ROOT, "ls-files", "-z", "--", "*.edn"], { encoding: "utf8" })
  .split("\0")
  .filter(Boolean)
  .sort();
const excluded = tracked.filter((rel) => excludedReason(rel)).map((rel) => `${rel} (${excludedReason(rel)})`);
const ednData = tracked.filter((rel) => !excludedReason(rel));

const modulesBySource = new Map<string, { file: string; mod: OsdkDataModule }>();
for (const file of (await readdir(DATA_DIR)).filter((f) => f.endsWith(".osdk.mts")).sort()) {
  const mod = (await import(pathToFileURL(join(DATA_DIR, file)).href)) as OsdkDataModule;
  const rel = mod.SOURCE_METADATA?.relativePath;
  if (!rel) throw new Error(`${file}: SOURCE_METADATA.relativePath missing`);
  modulesBySource.set(rel, { file, mod });
}

let passed = 0;
const failures: string[] = [];
const deferred: string[] = [];
const parseErrors: string[] = [];

for (const rel of ednData) {
  const entry = modulesBySource.get(rel);
  const size = (await stat(join(REPO_ROOT, rel))).size;
  if (!entry && size <= DEFERRED_LARGE_BYTES) {
    failures.push(`${rel}: no osdk/data/*.osdk.mts module (coverage gap)`);
    continue;
  }
  const raw = await readFile(join(REPO_ROOT, rel), "utf8");
  let forms: EdnValue[];
  try {
    forms = parseEdnAll(raw);
  } catch (e) {
    parseErrors.push(`${rel}: ${(e as Error).message}`);
    continue;
  }
  if (!entry) {
    deferred.push(`${rel} (${size} bytes > ${DEFERRED_LARGE_BYTES}; ${forms.length} form(s) parsed; no module by design)`);
    continue;
  }
  const { mod, file } = entry;
  const issues: string[] = [];
  const exported = (mod.CANONICAL_EDN_FORMS ?? []) as readonly EdnValue[];
  if (!Array.isArray(mod.CANONICAL_EDN_FORMS)) issues.push("CANONICAL_EDN_FORMS missing");
  if (canonicalEdnHash(forms) !== canonicalEdnHash(exported)) {
    const diffs = diffCanonicalEdn(forms, exported, 5);
    issues.push(`canonical EDN mismatch at ${diffs.map((d) => d.path).join(", ") || "(root)"}`);
  }
  const srcSha = sha256(raw);
  if (mod.SOURCE_METADATA?.sourceSha256 !== srcSha) {
    issues.push(`source sha256 drift (module=${String(mod.SOURCE_METADATA?.sourceSha256).slice(0, 12)} edn=${srcSha.slice(0, 12)}); regenerate`);
  }
  if (mod.SOURCE_METADATA?.dualMaintenanceMode !== "mts-canonical-edn-retained") {
    issues.push(`unexpected dualMaintenanceMode ${String(mod.SOURCE_METADATA?.dualMaintenanceMode)}`);
  }
  const stats = inspectEdnStructure(forms);
  const mapped = new Set((mod.EDN_KEY_MAPPING ?? []).map((k) => k.ednKey));
  const missing = stats.keys.filter((k) => !mapped.has(k.ednKey));
  if (missing.length > 0) issues.push(`${missing.length} EDN key(s) unmapped, e.g. ${missing[0].ednKey}`);
  if ((mod.EDN_TAGGED_VALUES ?? []).length !== stats.taggedValues.length) {
    issues.push(`tagged literal count ${String(mod.EDN_TAGGED_VALUES?.length)} != ${stats.taggedValues.length}`);
  }
  if (
    !Array.isArray(mod.OSDK_SEED_RECORDS) ||
    mod.OSDK_SEED_RECORDS.some((r) => typeof r?.objectApiName !== "string" || typeof r?.record?.recordId !== "string")
  ) {
    issues.push("OSDK_SEED_RECORDS missing or malformed");
  }
  if (issues.length === 0) {
    passed += 1;
    console.log(`PASS ${rel} <- osdk/data/${file}`);
  } else {
    failures.push(`${rel} <- osdk/data/${file}: ${issues.join("; ")}`);
  }
}

for (const rel of modulesBySource.keys()) {
  if (!ednData.includes(rel)) failures.push(`${rel}: module present but .edn is not a tracked data file (orphan)`);
}

for (const d of deferred) console.log(`DEFER ${d}`);
for (const e of excluded) console.log(`SKIP ${e}`);
for (const e of parseErrors) console.error(`PARSE-ERROR ${e}`);
for (const f of failures) console.error(`FAIL ${f}`);
const parseable = ednData.length - parseErrors.length;
console.log(
  `[osdk:parity] edn-data=${ednData.length} parseable=${parseable} passed=${passed} deferred-large=${deferred.length} failed=${failures.length} parse-errors=${parseErrors.length} excluded=${excluded.length}`,
);
if (failures.length > 0 || parseErrors.length > 0) process.exitCode = 1;
