// One accepted and one rejected case per action type, on synthetic fixtures.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ACTION_BINDINGS, REPO_FULL_NAME, type ActionApiName } from "./constants.mts";
import { FIXED_NOW, seedFixture } from "./fixtures.mts";
import { createDomainOsdkRuntime, type DomainOsdkRuntime } from "./runtime.mts";

type Params = Record<string, unknown>;
interface ActionCase {
  readonly setup?: (rt: DomainOsdkRuntime) => void;
  readonly ok: Params;
  readonly check: (rt: DomainOsdkRuntime) => void;
  readonly reject: Params;
  readonly rejectMatch: RegExp;
}

const fresh = () => seedFixture(createDomainOsdkRuntime({ now: () => FIXED_NOW }));
const must = (rt: DomainOsdkRuntime, action: ActionApiName, params: Params) => {
  const r = rt.submit(action, params);
  assert.equal(r.ok, true, r.reason);
};
const obj = (rt: DomainOsdkRuntime, type: string, pk: string) => rt.getObject(type, pk);

const ACTION_CASES: Record<ActionApiName, ActionCase> = {
  "register-source-provider": {
    ok: { providerId: "prov-usb", providerName: "USB", providerKind: "document-provider", registeredAt: FIXED_NOW },
    check: (rt) => assert.equal(obj(rt, "SourceProvider", "prov-usb")?.providerActive, true),
    reject: { providerId: "prov-x", providerName: "X", providerKind: "ftp", registeredAt: FIXED_NOW },
    rejectMatch: /providerKind/,
  },
  "deactivate-source-provider": {
    ok: { providerId: "prov-hozon", providerActive: false },
    check: (rt) => assert.equal(obj(rt, "SourceProvider", "prov-hozon")?.providerActive, false),
    reject: { providerId: "prov-local", providerActive: false },
    rejectMatch: /Eject/,
  },
  "mount-volume": {
    ok: { volumeId: "vol-usb", volumeName: "USB drive", volumeKind: "usb", providerId: "prov-local", totalBytes: 1000, freeBytes: 500 },
    check: (rt) => assert.equal(obj(rt, "Volume", "vol-usb")?.mountState, "mounted"),
    reject: { volumeId: "vol-bad", volumeName: "Bad", volumeKind: "usb", providerId: "prov-missing", totalBytes: 1, freeBytes: 1 },
    rejectMatch: /missing SourceProvider/,
  },
  "eject-volume": {
    ok: { volumeId: "vol-sd", mountState: "ejected" },
    check: (rt) => assert.equal(obj(rt, "Volume", "vol-sd")?.mountState, "ejected"),
    reject: { volumeId: "vol-sd", mountState: "mounted" },
    rejectMatch: /mountState/,
  },
  "create-folder": {
    ok: { folderId: "fld-music", folderName: "Music", volumeId: "vol-internal", parentFolderId: "fld-root" },
    check: (rt) => assert.equal(obj(rt, "Folder", "fld-music")?.lifecycleState, "active"),
    reject: { folderId: "fld-dup", folderName: "Download", volumeId: "vol-internal", parentFolderId: "fld-root" },
    rejectMatch: /already exists/,
  },
  "rename-folder": {
    ok: { folderId: "fld-download", folderName: "Downloads" },
    check: (rt) => assert.equal(obj(rt, "Folder", "fld-download")?.folderName, "Downloads"),
    reject: { folderId: "fld-download", folderName: "Pictures" },
    rejectMatch: /already exists/,
  },
  "trash-folder": {
    ok: { folderId: "fld-pictures", lifecycleState: "trashed" },
    check: (rt) => {
      assert.equal(obj(rt, "Folder", "fld-pictures")?.lifecycleState, "trashed");
      assert.equal(obj(rt, "Folder", "fld-pictures")?.trashedAt, FIXED_NOW);
    },
    reject: { folderId: "fld-missing", lifecycleState: "trashed" },
    rejectMatch: /No Folder/,
  },
  "restore-folder": {
    setup: (rt) => must(rt, "trash-folder", { folderId: "fld-pictures", lifecycleState: "trashed" }),
    ok: { folderId: "fld-pictures", lifecycleState: "active" },
    check: (rt) => {
      assert.equal(obj(rt, "Folder", "fld-pictures")?.lifecycleState, "active");
      assert.equal(obj(rt, "Folder", "fld-pictures")?.trashedAt, undefined);
    },
    reject: { folderId: "fld-download", lifecycleState: "active" },
    rejectMatch: /lifecycleState is active/,
  },
  "delete-folder": {
    setup: (rt) => {
      must(rt, "create-folder", { folderId: "fld-empty", folderName: "Empty", volumeId: "vol-internal", parentFolderId: "fld-root" });
      must(rt, "trash-folder", { folderId: "fld-empty", lifecycleState: "trashed" });
      must(rt, "trash-folder", { folderId: "fld-download", lifecycleState: "trashed" });
    },
    ok: { folderId: "fld-empty" },
    check: (rt) => assert.equal(obj(rt, "Folder", "fld-empty"), undefined),
    reject: { folderId: "fld-download" },
    rejectMatch: /still holds entries/,
  },
  "index-entry": {
    ok: { entryId: "ent-new", entryName: "notes.txt", volumeId: "vol-internal", folderId: "fld-download", mimeType: "text/plain", category: "document", sizeBytes: 12, contentSha256: "e".repeat(64), modifiedAt: FIXED_NOW, isHidden: false },
    check: (rt) => assert.equal(obj(rt, "Entry", "ent-new")?.lifecycleState, "active"),
    reject: { entryId: "ent-neg", entryName: "neg.bin", volumeId: "vol-internal", folderId: "fld-download", mimeType: "x", category: "other", sizeBytes: -1, contentSha256: "f".repeat(64), modifiedAt: FIXED_NOW, isHidden: false },
    rejectMatch: /non-negative/,
  },
  "rename-entry": {
    ok: { entryId: "ent-manual", entryName: "manual.pdf" },
    check: (rt) => assert.equal(obj(rt, "Entry", "ent-manual")?.entryName, "manual.pdf"),
    reject: { entryId: "ent-manual", entryName: "sample-clip.mp4" },
    rejectMatch: /already exists/,
  },
  "move-entry": {
    ok: { entryId: "ent-clip", folderId: "fld-sd-root", volumeId: "vol-sd" },
    check: (rt) => assert.equal(obj(rt, "Entry", "ent-clip")?.folderId, "fld-sd-root"),
    reject: { entryId: "ent-clip", folderId: "fld-sd-root", volumeId: "vol-internal" },
    rejectMatch: /not on volume/,
  },
  "copy-entry": {
    ok: { entryId: "ent-manual-copy", copiedFromEntryId: "ent-manual", folderId: "fld-sd-root", volumeId: "vol-sd" },
    check: (rt) => {
      const copy = obj(rt, "Entry", "ent-manual-copy");
      assert.equal(copy?.contentSha256, obj(rt, "Entry", "ent-manual")?.contentSha256);
      assert.equal(copy?.entryName, "sample-manual.pdf");
      assert.equal(copy?.copiedFromEntryId, "ent-manual");
    },
    reject: { entryId: "ent-manual-copy2", copiedFromEntryId: "ent-manual", folderId: "fld-download", volumeId: "vol-internal" },
    rejectMatch: /already exists/,
  },
  "trash-entry": {
    ok: { entryId: "ent-clip", lifecycleState: "trashed" },
    check: (rt) => assert.equal(obj(rt, "Entry", "ent-clip")?.lifecycleState, "trashed"),
    reject: { entryId: "ent-clip", lifecycleState: "deleted" },
    rejectMatch: /lifecycleState/,
  },
  "restore-entry": {
    setup: (rt) => must(rt, "trash-entry", { entryId: "ent-clip", lifecycleState: "trashed" }),
    ok: { entryId: "ent-clip", lifecycleState: "active" },
    check: (rt) => assert.equal(obj(rt, "Entry", "ent-clip")?.lifecycleState, "active"),
    reject: { entryId: "ent-manual", lifecycleState: "active" },
    rejectMatch: /lifecycleState is active/,
  },
  "delete-entry": {
    setup: (rt) => must(rt, "trash-entry", { entryId: "ent-clip", lifecycleState: "trashed" }),
    ok: { entryId: "ent-clip" },
    check: (rt) => assert.equal(obj(rt, "Entry", "ent-clip"), undefined),
    reject: { entryId: "ent-manual" },
    rejectMatch: /needs trashed/,
  },
  "link-entry-to-hozon-file": {
    ok: { entryId: "ent-manual", hozonFileId: "file-synthetic-001" },
    check: (rt) => assert.equal(obj(rt, "Entry", "ent-manual")?.hozonFileId, "file-synthetic-001"),
    reject: { entryId: "ent-manual" },
    rejectMatch: /hozonFileId/,
  },
  "grant-folder-access": {
    ok: { grantId: "grant-editor", folderId: "fld-download", granteeAppId: "app.example.editor", accessLevel: "read-write", issuedAt: "2026-12-16T00:00:00.000Z", expiresAt: "2026-12-17T00:00:00.000Z" },
    check: (rt) => assert.equal(obj(rt, "Grant", "grant-editor")?.grantState, "active"),
    reject: { grantId: "grant-bad", folderId: "fld-download", granteeAppId: "app.example.editor", accessLevel: "read", issuedAt: "2026-12-17T00:00:00.000Z", expiresAt: "2026-12-16T00:00:00.000Z" },
    rejectMatch: /expiresAt/,
  },
  "revoke-grant": {
    ok: { grantId: "grant-gallery", grantState: "revoked" },
    check: (rt) => {
      assert.equal(obj(rt, "Grant", "grant-gallery")?.grantState, "revoked");
      assert.equal(obj(rt, "Grant", "grant-gallery")?.revokedAt, FIXED_NOW);
    },
    reject: { grantId: "grant-gallery", grantState: "revoked", scope: "everything" },
    rejectMatch: /Unknown parameter/,
  },
};

describe(`${REPO_FULL_NAME} action types`, () => {
  it("has a test case for every action type", () => {
    assert.deepEqual(Object.keys(ACTION_CASES).sort(), Object.keys(ACTION_BINDINGS).sort());
  });

  for (const [action, c] of Object.entries(ACTION_CASES) as Array<[ActionApiName, ActionCase]>) {
    it(`${action}: validates, executes and rejects invalid input`, () => {
      const rt = fresh();
      c.setup?.(rt);
      const before = rt.getReceipts().length;
      const result = rt.submit(action, c.ok);
      assert.equal(result.ok, true, result.reason);
      assert.equal(result.receipt?.executionMode, "VALIDATE_AND_EXECUTE");
      assert.equal(result.receipt?.egressPermitted, false);
      assert.equal(rt.getReceipts().length, before + 1);
      c.check(rt);

      const rejected = fresh();
      c.setup?.(rejected);
      const bad = rejected.submit(action, c.reject);
      assert.equal(bad.ok, false);
      assert.match(bad.reason ?? "", c.rejectMatch);
    });
  }

  it("VALIDATE_ONLY never writes", () => {
    const rt = fresh();
    const count = rt.listObjects("Entry").length;
    const dry = rt.executeAction("trash-entry", "VALIDATE_ONLY", { entryId: "ent-clip", lifecycleState: "trashed", egressPermitted: false });
    assert.equal(dry.ok, true);
    assert.equal(rt.getObject("Entry", "ent-clip")?.lifecycleState, "active");
    assert.equal(rt.listObjects("Entry").length, count);
  });
});
