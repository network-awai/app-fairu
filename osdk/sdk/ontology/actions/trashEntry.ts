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

export namespace trashEntry {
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
    trashedAt: {
      displayName: 'TrashedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Moves an active entry to the trash.
   */
  export interface Params {
    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Entry>;

    readonly trashedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves an active entry to the trash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: trashEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<trashEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves an active entry to the trash.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.ObjectType<Entry>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} [trashedAt]
 */
export interface trashEntry extends ActionDefinition<trashEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'trashEntry';
    description: 'Moves an active entry to the trash.';
    displayName: 'Move Entry to Trash';
    modifiedEntities: {
      Entry: {
        created: false;
        modified: true;
      };
    };
    parameters: trashEntry.ParamsDefinition;
    rid: 'ri.action.trash-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trash-entry';

    signatures: trashEntry.Signatures;
  };
  apiName: 'trashEntry';
  type: 'action';
  unsanitizedApiName: 'trash-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const trashEntry: trashEntry = {
  apiName: 'trashEntry',
  type: 'action',
  unsanitizedApiName: 'trash-entry',
  osdkMetadata: $osdkMetadata,
};
