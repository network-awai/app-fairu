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

export namespace moveEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    folderId: {
      displayName: 'FolderId';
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
    volumeId: {
      displayName: 'VolumeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Moves an active entry into another active folder on a mounted volume.
   */
  export interface Params {
    readonly folderId: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Entry>;

    readonly volumeId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves an active entry into another active folder on a mounted volume.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: moveEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<moveEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves an active entry into another active folder on a mounted volume.
 * @param {ActionParam.PrimitiveType<"string">} folderId
 * @param {ActionParam.ObjectType<Entry>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} volumeId
 */
export interface moveEntry extends ActionDefinition<moveEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'moveEntry';
    description: 'Moves an active entry into another active folder on a mounted volume.';
    displayName: 'Move Entry';
    modifiedEntities: {
      Entry: {
        created: false;
        modified: true;
      };
    };
    parameters: moveEntry.ParamsDefinition;
    rid: 'ri.action.move-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'move-entry';

    signatures: moveEntry.Signatures;
  };
  apiName: 'moveEntry';
  type: 'action';
  unsanitizedApiName: 'move-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const moveEntry: moveEntry = {
  apiName: 'moveEntry',
  type: 'action',
  unsanitizedApiName: 'move-entry',
  osdkMetadata: $osdkMetadata,
};
