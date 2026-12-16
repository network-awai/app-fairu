import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BrowseEntry } from './BrowseEntry.js';
import type { ConfinementPolicy } from './ConfinementPolicy.js';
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

export namespace CatalogItem {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'catalogDisplayName'
    | 'catalogEgressPermitted'
    | 'catalogExecutionMode'
    | 'catalogItemId'
    | 'catalogPromotedAt'
    | 'catalogSortKey'
    | 'catalogValidationDigest'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedCatalogItems: ConfinementPolicy.ObjectSet;
    readonly sourceEntries: BrowseEntry.ObjectSet;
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
     *   display name: 'CatalogDisplayName'
     */
    readonly catalogDisplayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CatalogEgressPermitted'
     */
    readonly catalogEgressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CatalogExecutionMode'
     */
    readonly catalogExecutionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CatalogItemId'
     */
    readonly catalogItemId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CatalogPromotedAt'
     */
    readonly catalogPromotedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CatalogSortKey'
     */
    readonly catalogSortKey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CatalogValidationDigest'
     */
    readonly catalogValidationDigest: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CatalogItem, CatalogItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CatalogItem.Props = keyof CatalogItem.Props,
  > = $Osdk.Instance<CatalogItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CatalogItem.Props = keyof CatalogItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CatalogItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CatalogItem';
  primaryKeyApiName: 'catalogItemId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CatalogItem.ObjectSet;
    props: CatalogItem.Props;
    linksType: CatalogItem.Links;
    strictProps: CatalogItem.StrictProps;
    requiredProps: 'catalogItemId';
    apiName: 'CatalogItem';
    description: 'A promoted, governed catalog entry that mokuroku can sort, filter, and select. Catalog items carry a validation digest binding them to a specific confinement policy.';
    displayName: 'Catalog Item';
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
      governedCatalogItems: $ObjectMetadata.Link<ConfinementPolicy, true>;
      sourceEntries: $ObjectMetadata.Link<BrowseEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'catalogItemId';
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
       *   display name: 'CatalogDisplayName'
       */
      catalogDisplayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogEgressPermitted'
       */
      catalogEgressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogExecutionMode'
       */
      catalogExecutionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogItemId'
       */
      catalogItemId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogPromotedAt'
       */
      catalogPromotedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogSortKey'
       */
      catalogSortKey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogValidationDigest'
       */
      catalogValidationDigest: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.CatalogItem';
    status: 'ACTIVE';
    titleProperty: 'catalogItemId';
    type: 'object';
    visibility: undefined;
  };
}

export const CatalogItem = {
  type: 'object',
  apiName: 'CatalogItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'catalogItemId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CatalogItem',
  },
} satisfies CatalogItem & { internalDoNotUseMetadata: { rid: string } } as CatalogItem;
