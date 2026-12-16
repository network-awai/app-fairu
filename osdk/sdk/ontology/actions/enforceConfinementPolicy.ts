import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceConfinementPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogItemId: {
      displayName: 'CatalogItemId';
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
    policyAllowedRoots: {
      displayName: 'PolicyAllowedRoots';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyCreatedAt: {
      displayName: 'PolicyCreatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyMaxDepth: {
      displayName: 'PolicyMaxDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyReadOnly: {
      displayName: 'PolicyReadOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Applies a confinement policy to all catalog items governed by it, validating that no entry exceeds allowed roots or depth limits.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogItemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly policyAllowedRoots: ActionParam.PrimitiveType<'string'>;

    readonly policyCreatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyMaxDepth: ActionParam.PrimitiveType<'integer'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly policyReadOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies a confinement policy to all catalog items governed by it, validating that no entry exceeds allowed roots or depth limits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceConfinementPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceConfinementPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies a confinement policy to all catalog items governed by it, validating that no entry exceeds allowed roots or depth limits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [catalogItemId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} policyAllowedRoots
 * @param {ActionParam.PrimitiveType<"timestamp">} [policyCreatedAt]
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"integer">} policyMaxDepth
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"boolean">} [policyReadOnly]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceConfinementPolicy extends ActionDefinition<enforceConfinementPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceConfinementPolicy';
    description: 'Applies a confinement policy to all catalog items governed by it, validating that no entry exceeds allowed roots or depth limits.';
    displayName: 'Enforce Confinement Policy';
    modifiedEntities: {
      ConfinementPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceConfinementPolicy.ParamsDefinition;
    rid: 'ri.action.enforce-confinement-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-confinement-policy';

    signatures: enforceConfinementPolicy.Signatures;
  };
  apiName: 'enforceConfinementPolicy';
  type: 'action';
  unsanitizedApiName: 'enforce-confinement-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceConfinementPolicy: enforceConfinementPolicy = {
  apiName: 'enforceConfinementPolicy',
  type: 'action',
  unsanitizedApiName: 'enforce-confinement-policy',
  osdkMetadata: $osdkMetadata,
};
