// Synthetic fixture data (no real people, paths or files) for tests and `cli.mts validate`.
import type { ActionApiName } from "./constants.mts";
import type { DomainOsdkRuntime } from "./runtime.mts";

export const FIXED_NOW = "2026-12-16T09:00:00.000Z";

const SHA_A = "a".repeat(64);
const SHA_B = "b".repeat(64);
const SHA_C = "c".repeat(64);
const SHA_D = "d".repeat(64);

export const FIXTURE_STEPS: ReadonlyArray<readonly [ActionApiName, Record<string, unknown>]> = [
  ["register-source-provider", { providerId: "prov-local", providerName: "This device", providerKind: "local-fs", registeredAt: "2026-12-01T00:00:00.000Z" }],
  ["register-source-provider", { providerId: "prov-hozon", providerName: "Awai Drive", providerKind: "hozon", registeredAt: "2026-12-01T00:00:00.000Z" }],
  ["mount-volume", { volumeId: "vol-internal", volumeName: "Internal storage", volumeKind: "internal", providerId: "prov-local", totalBytes: 128_000_000_000, freeBytes: 40_000_000_000 }],
  ["mount-volume", { volumeId: "vol-sd", volumeName: "SD card", volumeKind: "sd-card", providerId: "prov-local", totalBytes: 64_000_000_000, freeBytes: 60_000_000_000 }],
  ["create-folder", { folderId: "fld-root", folderName: "Internal storage", volumeId: "vol-internal" }],
  ["create-folder", { folderId: "fld-download", folderName: "Download", volumeId: "vol-internal", parentFolderId: "fld-root" }],
  ["create-folder", { folderId: "fld-pictures", folderName: "Pictures", volumeId: "vol-internal", parentFolderId: "fld-root" }],
  ["create-folder", { folderId: "fld-sd-root", folderName: "SD card", volumeId: "vol-sd" }],
  ["index-entry", { entryId: "ent-manual", entryName: "sample-manual.pdf", volumeId: "vol-internal", folderId: "fld-download", mimeType: "application/pdf", category: "document", sizeBytes: 2_000_000, contentSha256: SHA_A, modifiedAt: "2026-12-02T10:00:00.000Z", isHidden: false }],
  ["index-entry", { entryId: "ent-clip", entryName: "sample-clip.mp4", volumeId: "vol-internal", folderId: "fld-download", mimeType: "video/mp4", category: "video", sizeBytes: 800_000_000, contentSha256: SHA_B, modifiedAt: "2026-12-03T10:00:00.000Z", isHidden: false }],
  ["index-entry", { entryId: "ent-photo", entryName: "sample-photo.jpg", volumeId: "vol-internal", folderId: "fld-pictures", mimeType: "image/jpeg", category: "image", sizeBytes: 3_000_000, contentSha256: SHA_C, modifiedAt: "2026-12-04T10:00:00.000Z", isHidden: false }],
  ["index-entry", { entryId: "ent-photo-dup", entryName: "sample-photo (1).jpg", volumeId: "vol-internal", folderId: "fld-download", mimeType: "image/jpeg", category: "image", sizeBytes: 3_000_000, contentSha256: SHA_C, modifiedAt: "2026-12-05T10:00:00.000Z", isHidden: false }],
  ["index-entry", { entryId: "ent-nomedia", entryName: ".nomedia", volumeId: "vol-internal", folderId: "fld-download", mimeType: "application/octet-stream", category: "other", sizeBytes: 0, contentSha256: SHA_D, modifiedAt: "2026-12-01T10:00:00.000Z", isHidden: true }],
  ["grant-folder-access", { grantId: "grant-gallery", folderId: "fld-pictures", granteeAppId: "app.example.gallery", accessLevel: "read", issuedAt: "2026-12-10T00:00:00.000Z", expiresAt: "2027-01-10T00:00:00.000Z" }],
];

/** Runs every fixture step through VALIDATE_ONLY -> VALIDATE_AND_EXECUTE; throws on the first failure. */
export function seedFixture(runtime: DomainOsdkRuntime): DomainOsdkRuntime {
  for (const [action, params] of FIXTURE_STEPS) {
    const result = runtime.submit(action, params);
    if (!result.ok) throw new Error(`Fixture step ${action} failed: ${result.reason}`);
  }
  return runtime;
}
