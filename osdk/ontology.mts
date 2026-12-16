// User ontology for network-awai/app-fairu (the Files by Google counterpart).
// Describes user data only: volumes, folders, file entries, app access grants
// and trash state. Repository-management types live in repo-meta.mts.
import { defineObject } from "@osdk/maker";
import {
  extCanonicalParent,
  extRepositoryAnchor,
  governedProperties,
  importAppObject,
  interfaceMapping,
} from "./governance.mts";
import {
  bool,
  createAction,
  deleteAction,
  fkLink,
  long,
  modifyAction,
  optStr,
  optTs,
  reqBool,
  reqChoice,
  reqLong,
  reqStr,
  reqTs,
  str,
  ts,
  type ObjectType,
} from "./maker-helpers.mts";
import {
  ENTRY_CATEGORIES,
  GRANT_ACCESS_LEVELS,
  PROVIDER_KINDS,
  VOLUME_KINDS,
} from "./enums.mts";

// Cross-app reference: network-awai/app-hozon owns File (PK fileId).
export const extHozonFile = importAppObject({
  apiName: "hozon.File",
  displayName: "Hozon File",
  pluralDisplayName: "Hozon Files",
  primaryKey: "fileId",
});

export const objSourceProvider = defineObject({
  apiName: "SourceProvider",
  displayName: "Source Provider",
  pluralDisplayName: "Source Providers",
  description: "A storage provider that supplies volumes to the file browser: the local file system, an Android document provider, or Awai Drive (hozon). Capability-scoped, with no fallback file system access.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerName",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    providerKind: str(),
    providerActive: bool(),
    registeredAt: ts(),
    lastHeartbeatAt: ts(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVolume = defineObject({
  apiName: "Volume",
  displayName: "Volume",
  pluralDisplayName: "Volumes",
  description: "A storage volume the user browses: internal storage, an SD card, a USB drive, or an Awai Drive mount.",
  primaryKeyPropertyApiName: "volumeId",
  titlePropertyApiName: "volumeName",
  implementsInterfaces: interfaceMapping,
  properties: {
    volumeId: str(),
    volumeName: str(),
    volumeKind: str(),
    providerId: str(),
    totalBytes: long(),
    freeBytes: long(),
    mountState: str(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFolder = defineObject({
  apiName: "Folder",
  displayName: "Folder",
  pluralDisplayName: "Folders",
  description: "A directory on a volume. The root folder of a volume has no parent folder.",
  primaryKeyPropertyApiName: "folderId",
  titlePropertyApiName: "folderName",
  implementsInterfaces: interfaceMapping,
  properties: {
    folderId: str(),
    folderName: str(),
    volumeId: str(),
    parentFolderId: str(),
    lifecycleState: str(),
    trashedAt: ts(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEntry = defineObject({
  apiName: "Entry",
  displayName: "Entry",
  pluralDisplayName: "Entries",
  description: "A file the user sees in the browser, with its size, type, content hash and trash state. Links to the Awai Drive File when the bytes live in hozon.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryName",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    entryName: str(),
    volumeId: str(),
    folderId: str(),
    mimeType: str(),
    category: str(),
    sizeBytes: long(),
    contentSha256: str(),
    isHidden: bool(),
    modifiedAt: ts(),
    lifecycleState: str(),
    trashedAt: ts(),
    copiedFromEntryId: str(),
    hozonFileId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrant = defineObject({
  apiName: "Grant",
  displayName: "Grant",
  pluralDisplayName: "Grants",
  description: "Access the user gave another app to one folder, read-only or read-write, until it expires or is revoked.",
  primaryKeyPropertyApiName: "grantId",
  titlePropertyApiName: "grantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    grantId: str(),
    folderId: str(),
    granteeAppId: str(),
    accessLevel: str(),
    grantState: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    revokedAt: ts(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

// ---- Links ---------------------------------------------------------------

export const linkVolumeProvider = fkLink({
  apiName: "volumeProvidedBy",
  one: objSourceProvider,
  oneSideName: "volumes",
  many: objVolume,
  manySideName: "sourceProvider",
  foreignKey: "providerId",
});
export const linkFolderVolume = fkLink({
  apiName: "folderOnVolume",
  one: objVolume,
  oneSideName: "folders",
  many: objFolder,
  manySideName: "volume",
  foreignKey: "volumeId",
});
export const linkFolderParent = fkLink({
  apiName: "folderInParent",
  one: objFolder,
  oneSideName: "subfolders",
  many: objFolder,
  manySideName: "parentFolder",
  foreignKey: "parentFolderId",
});
export const linkEntryFolder = fkLink({
  apiName: "entryInFolder",
  one: objFolder,
  oneSideName: "entries",
  many: objEntry,
  manySideName: "folder",
  foreignKey: "folderId",
});
export const linkEntryVolume = fkLink({
  apiName: "entryOnVolume",
  one: objVolume,
  oneSideName: "volumeEntries",
  many: objEntry,
  manySideName: "volume",
  foreignKey: "volumeId",
});
export const linkEntryCopiedFrom = fkLink({
  apiName: "entryCopiedFrom",
  one: objEntry,
  oneSideName: "copies",
  many: objEntry,
  manySideName: "copiedFrom",
  foreignKey: "copiedFromEntryId",
});
export const linkGrantFolder = fkLink({
  apiName: "grantOnFolder",
  one: objFolder,
  oneSideName: "grants",
  many: objGrant,
  manySideName: "folder",
  foreignKey: "folderId",
});
export const linkEntryHozonFile = fkLink({
  apiName: "entryStoredInHozonFile",
  one: extHozonFile,
  oneSideName: "fairuEntries",
  many: objEntry,
  manySideName: "hozonFile",
  foreignKey: "hozonFileId",
});
export const linkToRepositoryAnchor = fkLink({
  apiName: "appFilesConfinementToRepositoryAnchor",
  one: extRepositoryAnchor as unknown as ObjectType,
  oneSideName: "appFilesConfinementGovernedRecords",
  many: objEntry,
  manySideName: "repositoryAnchor",
  foreignKey: "repositoryAnchorId",
});
export const linkToCanonicalParent = fkLink({
  apiName: "appFilesConfinementToCanonicalParent",
  one: extCanonicalParent as unknown as ObjectType,
  oneSideName: "appFilesConfinementDomainItems",
  many: objEntry,
  manySideName: "canonicalDomain",
  foreignKey: "canonicalTargetId",
});

// ---- Actions ---------------------------------------------------------------

export const actionRegisterSourceProvider = createAction(objSourceProvider, {
  apiName: "register-source-provider",
  displayName: "Register Source Provider",
  description: "Registers a storage provider and marks it active.",
  parameters: {
    providerId: reqStr(),
    providerName: reqStr(),
    providerKind: reqChoice(PROVIDER_KINDS),
    registeredAt: reqTs(),
  },
});
export const actionDeactivateSourceProvider = modifyAction(objSourceProvider, {
  apiName: "deactivate-source-provider",
  displayName: "Deactivate Source Provider",
  description: "Stops a provider from supplying volumes. Its volumes must be unmounted first.",
  parameters: { providerActive: reqBool() },
});
export const actionMountVolume = createAction(objVolume, {
  apiName: "mount-volume",
  displayName: "Mount Volume",
  description: "Adds a volume from an active provider and marks it mounted.",
  parameters: {
    volumeId: reqStr(),
    volumeName: reqStr(),
    volumeKind: reqChoice(VOLUME_KINDS),
    providerId: reqStr(),
    totalBytes: reqLong(),
    freeBytes: reqLong(),
  },
});
export const actionEjectVolume = modifyAction(objVolume, {
  apiName: "eject-volume",
  displayName: "Eject Volume",
  description: "Marks a mounted volume as ejected.",
  parameters: { mountState: reqChoice(["ejected"]) },
});
export const actionCreateFolder = createAction(objFolder, {
  apiName: "create-folder",
  displayName: "Create Folder",
  description: "Creates a folder on a mounted volume, under an active parent folder or at the volume root.",
  parameters: {
    folderId: reqStr(),
    folderName: reqStr(),
    volumeId: reqStr(),
    parentFolderId: optStr(),
  },
});
export const actionRenameFolder = modifyAction(objFolder, {
  apiName: "rename-folder",
  displayName: "Rename Folder",
  description: "Renames an active folder.",
  parameters: { folderName: reqStr() },
});
export const actionTrashFolder = modifyAction(objFolder, {
  apiName: "trash-folder",
  displayName: "Move Folder to Trash",
  description: "Moves an active folder to the trash.",
  parameters: { lifecycleState: reqChoice(["trashed"]), trashedAt: optTs() },
});
export const actionRestoreFolder = modifyAction(objFolder, {
  apiName: "restore-folder",
  displayName: "Restore Folder",
  description: "Restores a trashed folder.",
  parameters: { lifecycleState: reqChoice(["active"]) },
});
export const actionDeleteFolder = deleteAction(objFolder, {
  apiName: "delete-folder",
  displayName: "Delete Folder Forever",
  description: "Deletes a trashed folder that holds no entries and no subfolders.",
});
export const actionIndexEntry = createAction(objEntry, {
  apiName: "index-entry",
  displayName: "Index Entry",
  description: "Records a file found in an active folder of a mounted volume.",
  parameters: {
    entryId: reqStr(),
    entryName: reqStr(),
    volumeId: reqStr(),
    folderId: reqStr(),
    mimeType: reqStr(),
    category: reqChoice(ENTRY_CATEGORIES),
    sizeBytes: reqLong(),
    contentSha256: reqStr(),
    modifiedAt: reqTs(),
    isHidden: reqBool(),
    hozonFileId: optStr(),
  },
});
export const actionRenameEntry = modifyAction(objEntry, {
  apiName: "rename-entry",
  displayName: "Rename Entry",
  description: "Renames an active entry. The new name must not be taken in its folder.",
  parameters: { entryName: reqStr() },
});
export const actionMoveEntry = modifyAction(objEntry, {
  apiName: "move-entry",
  displayName: "Move Entry",
  description: "Moves an active entry into another active folder on a mounted volume.",
  parameters: { folderId: reqStr(), volumeId: reqStr() },
});
export const actionCopyEntry = createAction(objEntry, {
  apiName: "copy-entry",
  displayName: "Copy Entry",
  description: "Copies an active entry into an active folder. The copy keeps size, type and content hash and records its source.",
  parameters: {
    entryId: reqStr(),
    copiedFromEntryId: reqStr(),
    folderId: reqStr(),
    volumeId: reqStr(),
  },
});
export const actionTrashEntry = modifyAction(objEntry, {
  apiName: "trash-entry",
  displayName: "Move Entry to Trash",
  description: "Moves an active entry to the trash.",
  parameters: { lifecycleState: reqChoice(["trashed"]), trashedAt: optTs() },
});
export const actionRestoreEntry = modifyAction(objEntry, {
  apiName: "restore-entry",
  displayName: "Restore Entry",
  description: "Restores a trashed entry into its folder, which must be active.",
  parameters: { lifecycleState: reqChoice(["active"]) },
});
export const actionDeleteEntry = deleteAction(objEntry, {
  apiName: "delete-entry",
  displayName: "Delete Entry Forever",
  description: "Permanently deletes an entry that is already in the trash.",
});
export const actionLinkEntryToHozonFile = modifyAction(objEntry, {
  apiName: "link-entry-to-hozon-file",
  displayName: "Link Entry to Awai Drive File",
  description: "Records that the entry's bytes live in an Awai Drive (hozon) File.",
  parameters: { hozonFileId: reqStr() },
});
export const actionGrantFolderAccess = createAction(objGrant, {
  apiName: "grant-folder-access",
  displayName: "Grant Folder Access",
  description: "Lets another app on this device read, or read and write, one active folder until the grant expires.",
  parameters: {
    grantId: reqStr(),
    folderId: reqStr(),
    granteeAppId: reqStr(),
    accessLevel: reqChoice(GRANT_ACCESS_LEVELS),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
  },
});
export const actionRevokeGrant = modifyAction(objGrant, {
  apiName: "revoke-grant",
  displayName: "Revoke Grant",
  description: "Revokes an active grant immediately.",
  parameters: { grantState: reqChoice(["revoked"]), revokedAt: optTs() },
});
