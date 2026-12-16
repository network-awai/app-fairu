import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runConformanceSuite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    suiteAllPassed: {
      displayName: 'SuiteAllPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    suiteCoverageRatio: {
      displayName: 'SuiteCoverageRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    suiteId: {
      displayName: 'SuiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suiteLastRunAt: {
      displayName: 'SuiteLastRunAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    suiteName: {
      displayName: 'SuiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suiteTestCount: {
      displayName: 'SuiteTestCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes all tests in a conformance suite against the current confinement policies and records pass/fail status and coverage.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly suiteAllPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly suiteCoverageRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly suiteId: ActionParam.PrimitiveType<'string'>;

    readonly suiteLastRunAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly suiteName: ActionParam.PrimitiveType<'string'>;

    readonly suiteTestCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes all tests in a conformance suite against the current confinement policies and records pass/fail status and coverage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runConformanceSuite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runConformanceSuite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes all tests in a conformance suite against the current confinement policies and records pass/fail status and coverage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [suiteAllPassed]
 * @param {ActionParam.PrimitiveType<"double">} [suiteCoverageRatio]
 * @param {ActionParam.PrimitiveType<"string">} suiteId
 * @param {ActionParam.PrimitiveType<"timestamp">} suiteLastRunAt
 * @param {ActionParam.PrimitiveType<"string">} suiteName
 * @param {ActionParam.PrimitiveType<"integer">} suiteTestCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runConformanceSuite extends ActionDefinition<runConformanceSuite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runConformanceSuite';
    description: 'Executes all tests in a conformance suite against the current confinement policies and records pass/fail status and coverage.';
    displayName: 'Run Conformance Suite';
    modifiedEntities: {
      ConformanceTestSuite: {
        created: true;
        modified: false;
      };
    };
    parameters: runConformanceSuite.ParamsDefinition;
    rid: 'ri.action.run-conformance-suite';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-conformance-suite';

    signatures: runConformanceSuite.Signatures;
  };
  apiName: 'runConformanceSuite';
  type: 'action';
  unsanitizedApiName: 'run-conformance-suite';
  osdkMetadata: typeof $osdkMetadata;
}

export const runConformanceSuite: runConformanceSuite = {
  apiName: 'runConformanceSuite',
  type: 'action',
  unsanitizedApiName: 'run-conformance-suite',
  osdkMetadata: $osdkMetadata,
};
