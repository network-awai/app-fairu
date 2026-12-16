import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Volume } from './Volume.js';
import type { Entry } from './Entry.js';
import type { Grant } from './Grant.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace Folder {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'folderId'
    | 'folderName'
    | 'governanceStatus'
    | 'lifecycleState'
    | 'parentFolderId'
    | 'trashedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeId';

  export interface Links {
    readonly entries: Entry.ObjectSet;
    readonly grants: Grant.ObjectSet;
    readonly parentFolder: $SingleLinkAccessor<Folder>;
    readonly subfolders: Folder.ObjectSet;
    readonly volume: $SingleLinkAccessor<Volume>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FolderId'
     */
    readonly folderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FolderName'
     */
    readonly folderName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleState'
     */
    readonly lifecycleState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentFolderId'
     */
    readonly parentFolderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrashedAt'
     */
    readonly trashedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VolumeId'
     */
    readonly volumeId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Folder, Folder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Folder.Props = keyof Folder.Props,
  > = $Osdk.Instance<Folder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Folder.Props = keyof Folder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Folder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Folder';
  primaryKeyApiName: 'folderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Folder.ObjectSet;
    props: Folder.Props;
    linksType: Folder.Links;
    strictProps: Folder.StrictProps;
    requiredProps: 'folderId';
    apiName: 'Folder';
    description: 'A directory on a volume. The root folder of a volume has no parent folder.';
    displayName: 'Folder';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      entries: $ObjectMetadata.Link<Entry, true>;
      grants: $ObjectMetadata.Link<Grant, true>;
      parentFolder: $ObjectMetadata.Link<Folder, false>;
      subfolders: $ObjectMetadata.Link<Folder, true>;
      volume: $ObjectMetadata.Link<Volume, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'folderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FolderId'
       */
      folderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FolderName'
       */
      folderName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleState'
       */
      lifecycleState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentFolderId'
       */
      parentFolderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrashedAt'
       */
      trashedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VolumeId'
       */
      volumeId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Folder';
    status: 'ACTIVE';
    titleProperty: 'folderName';
    type: 'object';
    visibility: undefined;
  };
}

export const Folder = {
  type: 'object',
  apiName: 'Folder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'folderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Folder',
  },
} satisfies Folder & { internalDoNotUseMetadata: { rid: string } } as Folder;
