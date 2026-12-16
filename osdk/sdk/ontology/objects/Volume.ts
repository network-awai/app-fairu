import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceProvider } from './SourceProvider.js';
import type { Folder } from './Folder.js';
import type { Entry } from './Entry.js';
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

export namespace Volume {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'freeBytes'
    | 'governanceStatus'
    | 'mountState'
    | 'providerId'
    | 'totalBytes'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeId'
    | 'volumeKind'
    | 'volumeName';

  export interface Links {
    readonly folders: Folder.ObjectSet;
    readonly sourceProvider: $SingleLinkAccessor<SourceProvider>;
    readonly volumeEntries: Entry.ObjectSet;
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
     *   display name: 'FreeBytes'
     */
    readonly freeBytes: $PropType['long'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MountState'
     */
    readonly mountState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderId'
     */
    readonly providerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalBytes'
     */
    readonly totalBytes: $PropType['long'] | undefined;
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
    readonly volumeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VolumeKind'
     */
    readonly volumeKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VolumeName'
     */
    readonly volumeName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Volume, Volume.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Volume.Props = keyof Volume.Props,
  > = $Osdk.Instance<Volume, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Volume.Props = keyof Volume.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Volume extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Volume';
  primaryKeyApiName: 'volumeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Volume.ObjectSet;
    props: Volume.Props;
    linksType: Volume.Links;
    strictProps: Volume.StrictProps;
    requiredProps: 'volumeId';
    apiName: 'Volume';
    description: 'A storage volume the user browses: internal storage, an SD card, a USB drive, or an Awai Drive mount.';
    displayName: 'Volume';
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
      folders: $ObjectMetadata.Link<Folder, true>;
      sourceProvider: $ObjectMetadata.Link<SourceProvider, false>;
      volumeEntries: $ObjectMetadata.Link<Entry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'volumeId';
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
       *   display name: 'FreeBytes'
       */
      freeBytes: $PropertyDef<'long', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MountState'
       */
      mountState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderId'
       */
      providerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalBytes'
       */
      totalBytes: $PropertyDef<'long', 'nullable', 'single'>;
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
      volumeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VolumeKind'
       */
      volumeKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VolumeName'
       */
      volumeName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Volume';
    status: 'ACTIVE';
    titleProperty: 'volumeName';
    type: 'object';
    visibility: undefined;
  };
}

export const Volume = {
  type: 'object',
  apiName: 'Volume',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'volumeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Volume',
  },
} satisfies Volume & { internalDoNotUseMetadata: { rid: string } } as Volume;
