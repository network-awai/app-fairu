import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BrowseCapabilityGrant } from './BrowseCapabilityGrant.js';
import type { ConfinementPolicy } from './ConfinementPolicy.js';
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

export namespace SourceProvider {
  export type PropertyKeys =
    | 'browseFnRef'
    | 'createdAt'
    | 'deniedOnMissingGrant'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'grantId'
    | 'lastInvokedAt'
    | 'policyId'
    | 'providerId'
    | 'providerName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizingGrant: $SingleLinkAccessor<BrowseCapabilityGrant>;
    readonly governingPolicy: $SingleLinkAccessor<ConfinementPolicy>;
    readonly producedEntries: BrowseEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BrowseFnRef'
     */
    readonly browseFnRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeniedOnMissingGrant'
     */
    readonly deniedOnMissingGrant: $PropType['boolean'] | undefined;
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
     *   display name: 'GrantId'
     */
    readonly grantId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInvokedAt'
     */
    readonly lastInvokedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderId'
     */
    readonly providerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProviderName'
     */
    readonly providerName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SourceProvider, SourceProvider.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceProvider.Props = keyof SourceProvider.Props,
  > = $Osdk.Instance<SourceProvider, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceProvider.Props = keyof SourceProvider.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SourceProvider extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SourceProvider';
  primaryKeyApiName: 'providerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SourceProvider.ObjectSet;
    props: SourceProvider.Props;
    linksType: SourceProvider.Links;
    strictProps: SourceProvider.StrictProps;
    requiredProps: 'providerId';
    apiName: 'SourceProvider';
    description: 'A browse-fn provider that app-files.source wraps, producing entries from a host capability without any fallback filesystem read.';
    displayName: 'Source Provider';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      authorizingGrant: $ObjectMetadata.Link<BrowseCapabilityGrant, false>;
      governingPolicy: $ObjectMetadata.Link<ConfinementPolicy, false>;
      producedEntries: $ObjectMetadata.Link<BrowseEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'providerId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BrowseFnRef'
       */
      browseFnRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeniedOnMissingGrant'
       */
      deniedOnMissingGrant: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GrantId'
       */
      grantId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInvokedAt'
       */
      lastInvokedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderId'
       */
      providerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderName'
       */
      providerName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SourceProvider';
    status: 'ACTIVE';
    titleProperty: 'providerId';
    type: 'object';
    visibility: undefined;
  };
}

export const SourceProvider = {
  type: 'object',
  apiName: 'SourceProvider',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'providerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SourceProvider',
  },
} satisfies SourceProvider & { internalDoNotUseMetadata: { rid: string } } as SourceProvider;
