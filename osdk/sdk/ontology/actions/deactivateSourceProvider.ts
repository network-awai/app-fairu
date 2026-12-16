import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { SourceProvider } from '../objects/SourceProvider.js';

export namespace deactivateSourceProvider {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<SourceProvider>;
    };
    providerActive: {
      displayName: 'ProviderActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Stops a provider from supplying volumes. Its volumes must be unmounted first.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<SourceProvider>;

    readonly providerActive: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Stops a provider from supplying volumes. Its volumes must be unmounted first.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateSourceProvider.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateSourceProvider.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Stops a provider from supplying volumes. Its volumes must be unmounted first.
 * @param {ActionParam.ObjectType<SourceProvider>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"boolean">} providerActive
 */
export interface deactivateSourceProvider extends ActionDefinition<deactivateSourceProvider.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateSourceProvider';
    description: 'Stops a provider from supplying volumes. Its volumes must be unmounted first.';
    displayName: 'Deactivate Source Provider';
    modifiedEntities: {
      SourceProvider: {
        created: false;
        modified: true;
      };
    };
    parameters: deactivateSourceProvider.ParamsDefinition;
    rid: 'ri.action.deactivate-source-provider';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-source-provider';

    signatures: deactivateSourceProvider.Signatures;
  };
  apiName: 'deactivateSourceProvider';
  type: 'action';
  unsanitizedApiName: 'deactivate-source-provider';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateSourceProvider: deactivateSourceProvider = {
  apiName: 'deactivateSourceProvider',
  type: 'action',
  unsanitizedApiName: 'deactivate-source-provider',
  osdkMetadata: $osdkMetadata,
};
