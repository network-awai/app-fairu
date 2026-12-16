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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    providerActive: {
      displayName: 'ProviderActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    providerEndpoint: {
      displayName: 'ProviderEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerId: {
      displayName: 'ProviderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerLastHeartbeat: {
      displayName: 'ProviderLastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerRegisteredAt: {
      displayName: 'ProviderRegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new fs/browse provider with its endpoint and capability metadata, marking it active for browse sessions.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly providerActive: ActionParam.PrimitiveType<'boolean'>;

    readonly providerEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly providerId: ActionParam.PrimitiveType<'string'>;

    readonly providerLastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly providerRegisteredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new fs/browse provider with its endpoint and capability metadata, marking it active for browse sessions.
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
 * Registers a new fs/browse provider with its endpoint and capability metadata, marking it active for browse sessions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} providerActive
 * @param {ActionParam.PrimitiveType<"string">} providerEndpoint
 * @param {ActionParam.PrimitiveType<"string">} providerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [providerLastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [providerRegisteredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSourceProvider extends ActionDefinition<registerSourceProvider.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSourceProvider';
    description: 'Registers a new fs/browse provider with its endpoint and capability metadata, marking it active for browse sessions.';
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
