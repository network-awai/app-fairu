import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Folder } from './Folder.js';
import type { Volume } from './Volume.js';
import type { File } from './File.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace Entry {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'category'
    | 'contentSha256'
    | 'copiedFromEntryId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'entryName'
    | 'executionMode'
    | 'folderId'
    | 'governanceStatus'
    | 'hozonFileId'
    | 'isHidden'
    | 'lifecycleState'
    | 'mimeType'
    | 'modifiedAt'
    | 'repositoryAnchorId'
    | 'sizeBytes'
    | 'trashedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeId';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly copiedFrom: $SingleLinkAccessor<Entry>;
    readonly copies: Entry.ObjectSet;
    readonly folder: $SingleLinkAccessor<Folder>;
    readonly hozonFile: $SingleLinkAccessor<File>;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly volume: $SingleLinkAccessor<Volume>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Category'
     */
    readonly category: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentSha256'
     */
    readonly contentSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CopiedFromEntryId'
     */
    readonly copiedFromEntryId: $PropType['string'] | undefined;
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
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EntryName'
     */
    readonly entryName: $PropType['string'] | undefined;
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
    readonly folderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HozonFileId'
     */
    readonly hozonFileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHidden'
     */
    readonly isHidden: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleState'
     */
    readonly lifecycleState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MimeType'
     */
    readonly mimeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModifiedAt'
     */
    readonly modifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SizeBytes'
     */
    readonly sizeBytes: $PropType['long'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Entry, Entry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Entry.Props = keyof Entry.Props,
  > = $Osdk.Instance<Entry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Entry.Props = keyof Entry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Entry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Entry';
  primaryKeyApiName: 'entryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Entry.ObjectSet;
    props: Entry.Props;
    linksType: Entry.Links;
    strictProps: Entry.StrictProps;
    requiredProps: 'entryId';
    apiName: 'Entry';
    description: 'A file the user sees in the browser, with its size, type, content hash and trash state. Links to the Awai Drive File when the bytes live in hozon.';
    displayName: 'Entry';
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
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      copiedFrom: $ObjectMetadata.Link<Entry, false>;
      copies: $ObjectMetadata.Link<Entry, true>;
      folder: $ObjectMetadata.Link<Folder, false>;
      hozonFile: $ObjectMetadata.Link<File, false>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      volume: $ObjectMetadata.Link<Volume, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Category'
       */
      category: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentSha256'
       */
      contentSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CopiedFromEntryId'
       */
      copiedFromEntryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryName'
       */
      entryName: $PropertyDef<'string', 'nullable', 'single'>;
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
      folderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HozonFileId'
       */
      hozonFileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHidden'
       */
      isHidden: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleState'
       */
      lifecycleState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MimeType'
       */
      mimeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModifiedAt'
       */
      modifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SizeBytes'
       */
      sizeBytes: $PropertyDef<'long', 'nullable', 'single'>;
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
    rid: 'ri.Entry';
    status: 'ACTIVE';
    titleProperty: 'entryName';
    type: 'object';
    visibility: undefined;
  };
}

export const Entry = {
  type: 'object',
  apiName: 'Entry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Entry',
  },
} satisfies Entry & { internalDoNotUseMetadata: { rid: string } } as Entry;
