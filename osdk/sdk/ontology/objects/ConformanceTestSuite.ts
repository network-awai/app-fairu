import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace ConformanceTestSuite {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'policyId'
    | 'repositoryAnchorId'
    | 'suiteAllPassed'
    | 'suiteCoverageRatio'
    | 'suiteId'
    | 'suiteLastRunAt'
    | 'suiteName'
    | 'suiteTestCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly validatedPolicy: $SingleLinkAccessor<ConfinementPolicy>;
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
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuiteAllPassed'
     */
    readonly suiteAllPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuiteCoverageRatio'
     */
    readonly suiteCoverageRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuiteId'
     */
    readonly suiteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SuiteLastRunAt'
     */
    readonly suiteLastRunAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuiteName'
     */
    readonly suiteName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuiteTestCount'
     */
    readonly suiteTestCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ConformanceTestSuite, ConformanceTestSuite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConformanceTestSuite.Props = keyof ConformanceTestSuite.Props,
  > = $Osdk.Instance<ConformanceTestSuite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConformanceTestSuite.Props = keyof ConformanceTestSuite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConformanceTestSuite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConformanceTestSuite';
  primaryKeyApiName: 'suiteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConformanceTestSuite.ObjectSet;
    props: ConformanceTestSuite.Props;
    linksType: ConformanceTestSuite.Links;
    strictProps: ConformanceTestSuite.StrictProps;
    requiredProps: 'suiteId';
    apiName: 'ConformanceTestSuite';
    description: 'A versioned suite of conformance tests (e.g., bounded_conformance.kotoba, confinement_parity_test.cljk) that validates policy enforcement and confinement parity.';
    displayName: 'Conformance Test Suite';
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
      validatedPolicy: $ObjectMetadata.Link<ConfinementPolicy, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'suiteId';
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
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuiteAllPassed'
       */
      suiteAllPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuiteCoverageRatio'
       */
      suiteCoverageRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuiteId'
       */
      suiteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuiteLastRunAt'
       */
      suiteLastRunAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuiteName'
       */
      suiteName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuiteTestCount'
       */
      suiteTestCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ConformanceTestSuite';
    status: 'ACTIVE';
    titleProperty: 'suiteId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConformanceTestSuite = {
  type: 'object',
  apiName: 'ConformanceTestSuite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'suiteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConformanceTestSuite',
  },
} satisfies ConformanceTestSuite & { internalDoNotUseMetadata: { rid: string } } as ConformanceTestSuite;
