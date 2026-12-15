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
    allowedRoot: {
      displayName: 'AllowedRoot';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    denyPatterns: {
      displayName: 'DenyPatterns';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enforcementEnabled: {
      displayName: 'EnforcementEnabled';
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
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    suiteId: {
      displayName: 'SuiteId';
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
   * Toggles enforcementEnabled and validates that denyPatterns are well-formed glob expressions before activation.
   */
  export interface Params {
    readonly allowedRoot: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly denyPatterns: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly suiteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggles enforcementEnabled and validates that denyPatterns are well-formed glob expressions before activation.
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
 * Toggles enforcementEnabled and validates that denyPatterns are well-formed glob expressions before activation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedRoot
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} denyPatterns
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} enforcementEnabled
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} [policyVersion]
 * @param {ActionParam.PrimitiveType<"string">} [suiteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceConfinementPolicy extends ActionDefinition<enforceConfinementPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceConfinementPolicy';
    description: 'Toggles enforcementEnabled and validates that denyPatterns are well-formed glob expressions before activation.';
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
