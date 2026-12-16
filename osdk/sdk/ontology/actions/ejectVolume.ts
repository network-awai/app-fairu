import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Volume } from '../objects/Volume.js';

export namespace ejectVolume {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    mountState: {
      displayName: 'MountState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Volume>;
    };
  };

  /**
   * Marks a mounted volume as ejected.
   */
  export interface Params {
    readonly mountState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Volume>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a mounted volume as ejected.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ejectVolume.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ejectVolume.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a mounted volume as ejected.
 * @param {ActionParam.PrimitiveType<"string">} mountState
 * @param {ActionParam.ObjectType<Volume>} objectToModifyParameter
 */
export interface ejectVolume extends ActionDefinition<ejectVolume.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ejectVolume';
    description: 'Marks a mounted volume as ejected.';
    displayName: 'Eject Volume';
    modifiedEntities: {
      Volume: {
        created: false;
        modified: true;
      };
    };
    parameters: ejectVolume.ParamsDefinition;
    rid: 'ri.action.eject-volume';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'eject-volume';

    signatures: ejectVolume.Signatures;
  };
  apiName: 'ejectVolume';
  type: 'action';
  unsanitizedApiName: 'eject-volume';
  osdkMetadata: typeof $osdkMetadata;
}

export const ejectVolume: ejectVolume = {
  apiName: 'ejectVolume',
  type: 'action',
  unsanitizedApiName: 'eject-volume',
  osdkMetadata: $osdkMetadata,
};
