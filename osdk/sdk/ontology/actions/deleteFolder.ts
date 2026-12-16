import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Folder } from '../objects/Folder.js';

export namespace deleteFolder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Folder>;
    };
  };

  /**
   * Deletes a trashed folder that holds no entries and no subfolders.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Folder>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deletes a trashed folder that holds no entries and no subfolders.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteFolder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteFolder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deletes a trashed folder that holds no entries and no subfolders.
 * @param {ActionParam.ObjectType<Folder>} objectToDeleteParameter
 */
export interface deleteFolder extends ActionDefinition<deleteFolder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteFolder';
    description: 'Deletes a trashed folder that holds no entries and no subfolders.';
    displayName: 'Delete Folder Forever';
    modifiedEntities: {};
    parameters: deleteFolder.ParamsDefinition;
    rid: 'ri.action.delete-folder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-folder';

    signatures: deleteFolder.Signatures;
  };
  apiName: 'deleteFolder';
  type: 'action';
  unsanitizedApiName: 'delete-folder';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteFolder: deleteFolder = {
  apiName: 'deleteFolder',
  type: 'action',
  unsanitizedApiName: 'delete-folder',
  osdkMetadata: $osdkMetadata,
};
