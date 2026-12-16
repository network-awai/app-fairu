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

export namespace renameEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    entryName: {
      displayName: 'EntryName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Entry>;
    };
  };

  /**
   * Renames an active entry. The new name must not be taken in its folder.
   */
  export interface Params {
    readonly entryName: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Entry>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renames an active entry. The new name must not be taken in its folder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renameEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renameEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renames an active entry. The new name must not be taken in its folder.
 * @param {ActionParam.PrimitiveType<"string">} entryName
 * @param {ActionParam.ObjectType<Entry>} objectToModifyParameter
 */
export interface renameEntry extends ActionDefinition<renameEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renameEntry';
    description: 'Renames an active entry. The new name must not be taken in its folder.';
    displayName: 'Rename Entry';
    modifiedEntities: {
      Entry: {
        created: false;
        modified: true;
      };
    };
    parameters: renameEntry.ParamsDefinition;
    rid: 'ri.action.rename-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rename-entry';

    signatures: renameEntry.Signatures;
  };
  apiName: 'renameEntry';
  type: 'action';
  unsanitizedApiName: 'rename-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const renameEntry: renameEntry = {
  apiName: 'renameEntry',
  type: 'action',
  unsanitizedApiName: 'rename-entry',
  osdkMetadata: $osdkMetadata,
};
