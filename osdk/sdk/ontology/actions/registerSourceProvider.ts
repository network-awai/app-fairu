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
    providerId: {
      displayName: 'ProviderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerKind: {
      displayName: 'ProviderKind';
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
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Registers a storage provider and marks it active.
   */
  export interface Params {
    readonly providerId: ActionParam.PrimitiveType<'string'>;

    readonly providerKind: ActionParam.PrimitiveType<'string'>;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a storage provider and marks it active.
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
 * Registers a storage provider and marks it active.
 * @param {ActionParam.PrimitiveType<"string">} providerId
 * @param {ActionParam.PrimitiveType<"string">} providerKind
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"timestamp">} registeredAt
 */
export interface registerSourceProvider extends ActionDefinition<registerSourceProvider.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSourceProvider';
    description: 'Registers a storage provider and marks it active.';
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
