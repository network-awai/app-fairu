import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSourceProvider {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    browseFnRef: {
      displayName: 'BrowseFnRef';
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
    deniedOnMissingGrant: {
      displayName: 'DeniedOnMissingGrant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    grantId: {
      displayName: 'GrantId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastInvokedAt: {
      displayName: 'LastInvokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    providerId: {
      displayName: 'ProviderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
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
   * Registers a new browse-fn provider with its browseFnRef, setting deniedOnMissingGrant to true by default.
   */
  export interface Params {
    readonly browseFnRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deniedOnMissingGrant: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastInvokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly providerId: ActionParam.PrimitiveType<'string'>;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new browse-fn provider with its browseFnRef, setting deniedOnMissingGrant to true by default.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSourceProvider.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSourceProvider.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new browse-fn provider with its browseFnRef, setting deniedOnMissingGrant to true by default.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} browseFnRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} deniedOnMissingGrant
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [grantId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInvokedAt]
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"string">} providerId
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSourceProvider extends ActionDefinition<registerSourceProvider.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSourceProvider';
    description: 'Registers a new browse-fn provider with its browseFnRef, setting deniedOnMissingGrant to true by default.';
    displayName: 'Register Source Provider';
    modifiedEntities: {
      SourceProvider: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSourceProvider.ParamsDefinition;
    rid: 'ri.action.register-source-provider';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-source-provider';

    signatures: registerSourceProvider.Signatures;
  };
  apiName: 'registerSourceProvider';
  type: 'action';
  unsanitizedApiName: 'register-source-provider';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSourceProvider: registerSourceProvider = {
  apiName: 'registerSourceProvider',
  type: 'action',
  unsanitizedApiName: 'register-source-provider',
  osdkMetadata: $osdkMetadata,
};
