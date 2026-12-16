import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createFolder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    folderId: {
      displayName: 'FolderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    folderName: {
      displayName: 'FolderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parentFolderId: {
      displayName: 'ParentFolderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    volumeId: {
      displayName: 'VolumeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a folder on a mounted volume, under an active parent folder or at the volume root.
   */
  export interface Params {
    readonly folderId: ActionParam.PrimitiveType<'string'>;

    readonly folderName: ActionParam.PrimitiveType<'string'>;

    readonly parentFolderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly volumeId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a folder on a mounted volume, under an active parent folder or at the volume root.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createFolder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createFolder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a folder on a mounted volume, under an active parent folder or at the volume root.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} folderId
 * @param {ActionParam.PrimitiveType<"string">} folderName
 * @param {ActionParam.PrimitiveType<"string">} [parentFolderId]
 * @param {ActionParam.PrimitiveType<"string">} volumeId
 */
export interface createFolder extends ActionDefinition<createFolder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createFolder';
    description: 'Creates a folder on a mounted volume, under an active parent folder or at the volume root.';
    displayName: 'Create Folder';
    modifiedEntities: {
      Folder: {
        created: true;
        modified: false;
      };
    };
    parameters: createFolder.ParamsDefinition;
    rid: 'ri.action.create-folder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-folder';

    signatures: createFolder.Signatures;
  };
  apiName: 'createFolder';
  type: 'action';
  unsanitizedApiName: 'create-folder';
  osdkMetadata: typeof $osdkMetadata;
}

export const createFolder: createFolder = {
  apiName: 'createFolder',
  type: 'action',
  unsanitizedApiName: 'create-folder',
  osdkMetadata: $osdkMetadata,
};
