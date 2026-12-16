import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BrowseEntry } from './BrowseEntry.js';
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

export namespace BrowseCapabilityGrant {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'grantExpiresAt'
    | 'grantId'
    | 'grantIssuedAt'
    | 'grantRevoked'
    | 'grantScopePath'
    | 'grantSessionToken'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizingGrant: $SingleLinkAccessor<BrowseEntry>;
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
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'GrantExpiresAt'
     */
    readonly grantExpiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantId'
     */
    readonly grantId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GrantIssuedAt'
     */
    readonly grantIssuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantRevoked'
     */
    readonly grantRevoked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantScopePath'
     */
    readonly grantScopePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantSessionToken'
     */
    readonly grantSessionToken: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BrowseCapabilityGrant, BrowseCapabilityGrant.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BrowseCapabilityGrant.Props = keyof BrowseCapabilityGrant.Props,
  > = $Osdk.Instance<BrowseCapabilityGrant, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BrowseCapabilityGrant.Props = keyof BrowseCapabilityGrant.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BrowseCapabilityGrant extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BrowseCapabilityGrant';
  primaryKeyApiName: 'grantId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BrowseCapabilityGrant.ObjectSet;
    props: BrowseCapabilityGrant.Props;
    linksType: BrowseCapabilityGrant.Links;
    strictProps: BrowseCapabilityGrant.StrictProps;
    requiredProps: 'grantId';
    apiName: 'BrowseCapabilityGrant';
    description: 'A grant that authorizes a specific browse session to spend an fs/browse capability against a source provider under a confinement policy.';
    displayName: 'Browse Capability Grant';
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
      authorizingGrant: $ObjectMetadata.Link<BrowseEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'grantId';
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
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GrantExpiresAt'
       */
      grantExpiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantId'
       */
      grantId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantIssuedAt'
       */
      grantIssuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantRevoked'
       */
      grantRevoked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantScopePath'
       */
      grantScopePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantSessionToken'
       */
      grantSessionToken: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BrowseCapabilityGrant';
    status: 'ACTIVE';
    titleProperty: 'grantId';
    type: 'object';
    visibility: undefined;
  };
}

export const BrowseCapabilityGrant = {
  type: 'object',
  apiName: 'BrowseCapabilityGrant',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'grantId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BrowseCapabilityGrant',
  },
} satisfies BrowseCapabilityGrant & { internalDoNotUseMetadata: { rid: string } } as BrowseCapabilityGrant;
