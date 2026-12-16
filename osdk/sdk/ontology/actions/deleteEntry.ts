import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Entry } from '../objects/Entry.js';

export namespace deleteEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Entry>;
    };
  };

  /**
   * Permanently deletes an entry that is already in the trash.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Entry>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Permanently deletes an entry that is already in the trash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Permanently deletes an entry that is already in the trash.
 * @param {ActionParam.ObjectType<Entry>} objectToDeleteParameter
 */
export interface deleteEntry extends ActionDefinition<deleteEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteEntry';
    description: 'Permanently deletes an entry that is already in the trash.';
    displayName: 'Delete Entry Forever';
    modifiedEntities: {};
    parameters: deleteEntry.ParamsDefinition;
    rid: 'ri.action.delete-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-entry';

    signatures: deleteEntry.Signatures;
  };
  apiName: 'deleteEntry';
  type: 'action';
  unsanitizedApiName: 'delete-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteEntry: deleteEntry = {
  apiName: 'deleteEntry',
  type: 'action',
  unsanitizedApiName: 'delete-entry',
  osdkMetadata: $osdkMetadata,
};
