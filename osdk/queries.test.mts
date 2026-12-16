// One test per Function (query type), on synthetic fixtures.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { REPO_FULL_NAME } from "./constants.mts";
import { QUERIES } from "./domain.mts";
import { FIXED_NOW, seedFixture } from "./fixtures.mts";
import { createDomainOsdkRuntime, type DomainOsdkRuntime } from "./runtime.mts";

const fresh = () => seedFixture(createDomainOsdkRuntime({ now: () => FIXED_NOW }));
const ids = (rt: DomainOsdkRuntime, query: string, params: Record<string, unknown> = {}, key = "entryId") => {
  const r = rt.query(query, params);
  assert.equal(r.ok, true, r.reason);
  return (r.value ?? []).map((row) => row[key]);
};

const QUERY_TESTS: Record<string, () => void> = {
  listFolder: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "listFolder", { folderId: "fld-download" }), ["ent-clip", "ent-manual", "ent-photo-dup"]);
    assert.deepEqual(ids(rt, "listFolder", { folderId: "fld-download", includeHidden: true }), ["ent-nomedia", "ent-clip", "ent-manual", "ent-photo-dup"]);
    rt.submit("trash-entry", { entryId: "ent-clip", lifecycleState: "trashed" });
    assert.deepEqual(ids(rt, "listFolder", { folderId: "fld-download" }), ["ent-manual", "ent-photo-dup"]);
    assert.equal(rt.query("listFolder", {}).ok, false);
  },
  listSubfolders: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "listSubfolders", { folderId: "fld-root" }, "folderId"), ["fld-download", "fld-pictures"]);
  },
  largeFiles: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "largeFiles", { minSizeBytes: 2_500_000 }), ["ent-clip", "ent-photo-dup", "ent-photo"]);
    assert.deepEqual(ids(rt, "largeFiles", { minSizeBytes: 1, limit: 1 }), ["ent-clip"]);
    assert.deepEqual(ids(rt, "largeFiles", { minSizeBytes: 1, volumeId: "vol-sd" }), []);
    assert.equal(rt.query("largeFiles", { minSizeBytes: "big" }).ok, false);
  },
  duplicateFiles: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "duplicateFiles"), ["ent-photo-dup", "ent-photo"]);
    rt.submit("trash-entry", { entryId: "ent-photo-dup", lifecycleState: "trashed" });
    assert.deepEqual(ids(rt, "duplicateFiles"), []);
  },
  trashedEntries: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "trashedEntries"), []);
    rt.submit("trash-entry", { entryId: "ent-clip", lifecycleState: "trashed", trashedAt: "2026-12-10T00:00:00.000Z" });
    rt.submit("trash-entry", { entryId: "ent-manual", lifecycleState: "trashed", trashedAt: "2026-12-11T00:00:00.000Z" });
    assert.deepEqual(ids(rt, "trashedEntries"), ["ent-manual", "ent-clip"]);
  },
};

describe(`${REPO_FULL_NAME} query types (Functions)`, () => {
  it("has a test for every Function", () => {
    assert.deepEqual(Object.keys(QUERY_TESTS).sort(), QUERIES.map((q) => q.apiName).sort());
  });
  for (const [name, test] of Object.entries(QUERY_TESTS)) it(name, test);
});
