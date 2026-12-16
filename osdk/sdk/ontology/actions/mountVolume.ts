import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mountVolume {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    freeBytes: {
      displayName: 'FreeBytes';
      multiplicity: false;
      nullable: false;
      type: 'long';
    };
    providerId: {
      displayName: 'ProviderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalBytes: {
      displayName: 'TotalBytes';
      multiplicity: false;
      nullable: false;
      type: 'long';
    };
    volumeId: {
      displayName: 'VolumeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    volumeKind: {
      displayName: 'VolumeKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    volumeName: {
      displayName: 'VolumeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Adds a volume from an active provider and marks it mounted.
   */
  export interface Params {
    readonly freeBytes: ActionParam.PrimitiveType<'long'>;

    readonly providerId: ActionParam.PrimitiveType<'string'>;

    readonly totalBytes: ActionParam.PrimitiveType<'long'>;

    readonly volumeId: ActionParam.PrimitiveType<'string'>;

    readonly volumeKind: ActionParam.PrimitiveType<'string'>;

    readonly volumeName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a volume from an active provider and marks it mounted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mountVolume.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mountVolume.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a volume from an active provider and marks it mounted.
 * @param {ActionParam.PrimitiveType<"long">} freeBytes
 * @param {ActionParam.PrimitiveType<"string">} providerId
 * @param {ActionParam.PrimitiveType<"long">} totalBytes
 * @param {ActionParam.PrimitiveType<"string">} volumeId
 * @param {ActionParam.PrimitiveType<"string">} volumeKind
 * @param {ActionParam.PrimitiveType<"string">} volumeName
 */
export interface mountVolume extends ActionDefinition<mountVolume.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mountVolume';
    description: 'Adds a volume from an active provider and marks it mounted.';
    displayName: 'Mount Volume';
    modifiedEntities: {
      Volume: {
        created: true;
        modified: false;
      };
    };
    parameters: mountVolume.ParamsDefinition;
    rid: 'ri.action.mount-volume';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mount-volume';

    signatures: mountVolume.Signatures;
  };
  apiName: 'mountVolume';
  type: 'action';
  unsanitizedApiName: 'mount-volume';
  osdkMetadata: typeof $osdkMetadata;
}

export const mountVolume: mountVolume = {
  apiName: 'mountVolume',
  type: 'action',
  unsanitizedApiName: 'mount-volume',
  osdkMetadata: $osdkMetadata,
};
