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

export namespace restoreEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    lifecycleState: {
      displayName: 'LifecycleState';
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
   * Restores a trashed entry into its folder, which must be active.
   */
  export interface Params {
    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Entry>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Restores a trashed entry into its folder, which must be active.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restoreEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restoreEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Restores a trashed entry into its folder, which must be active.
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.ObjectType<Entry>} objectToModifyParameter
 */
export interface restoreEntry extends ActionDefinition<restoreEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restoreEntry';
    description: 'Restores a trashed entry into its folder, which must be active.';
    displayName: 'Restore Entry';
    modifiedEntities: {
      Entry: {
        created: false;
        modified: true;
      };
    };
    parameters: restoreEntry.ParamsDefinition;
    rid: 'ri.action.restore-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restore-entry';

    signatures: restoreEntry.Signatures;
  };
  apiName: 'restoreEntry';
  type: 'action';
  unsanitizedApiName: 'restore-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const restoreEntry: restoreEntry = {
  apiName: 'restoreEntry',
  type: 'action',
  unsanitizedApiName: 'restore-entry',
  osdkMetadata: $osdkMetadata,
};
