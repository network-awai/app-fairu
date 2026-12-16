export {
  copyEntry,
  createFolder,
  deactivateSourceProvider,
  deleteEntry,
  deleteFolder,
  ejectVolume,
  grantFolderAccess,
  indexEntry,
  linkEntryToHozonFile,
  mountVolume,
  moveEntry,
  registerSourceProvider,
  renameEntry,
  renameFolder,
  restoreEntry,
  restoreFolder,
  revokeGrant,
  trashEntry,
  trashFolder,
} from './ontology/actions.js';
export * as $Actions from './ontology/actions.js';
export {} from './ontology/agents.js';
export * as $Agents from './ontology/agents.js';
export { DomainGovernedArtifact } from './ontology/interfaces.js';
export * as $Interfaces from './ontology/interfaces.js';
export {
  Entry,
  Folder,
  RepositoryAnchor,
  Grant,
  File,
  SekaiShushuDomain,
  SourceProvider,
  Volume,
} from './ontology/objects.js';
export * as $Objects from './ontology/objects.js';
export { duplicateFiles, largeFiles, listFolder, listSubfolders, trashedEntries } from './ontology/queries.js';
export * as $Queries from './ontology/queries.js';
export { $osdkMetadata } from './OntologyMetadata.js';
export { $branch, $ontologyRid } from './OntologyMetadata.js';
