import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace indexEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentSha256: {
      displayName: 'ContentSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryName: {
      displayName: 'EntryName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    folderId: {
      displayName: 'FolderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hozonFileId: {
      displayName: 'HozonFileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isHidden: {
      displayName: 'IsHidden';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    mimeType: {
      displayName: 'MimeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modifiedAt: {
      displayName: 'ModifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sizeBytes: {
      displayName: 'SizeBytes';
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
  };

  /**
   * Records a file found in an active folder of a mounted volume.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly contentSha256: ActionParam.PrimitiveType<'string'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly entryName: ActionParam.PrimitiveType<'string'>;

    readonly folderId: ActionParam.PrimitiveType<'string'>;

    readonly hozonFileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isHidden: ActionParam.PrimitiveType<'boolean'>;

    readonly mimeType: ActionParam.PrimitiveType<'string'>;

    readonly modifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sizeBytes: ActionParam.PrimitiveType<'long'>;

    readonly volumeId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a file found in an active folder of a mounted volume.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: indexEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<indexEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a file found in an active folder of a mounted volume.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"string">} contentSha256
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} entryName
 * @param {ActionParam.PrimitiveType<"string">} folderId
 * @param {ActionParam.PrimitiveType<"string">} [hozonFileId]
 * @param {ActionParam.PrimitiveType<"boolean">} isHidden
 * @param {ActionParam.PrimitiveType<"string">} mimeType
 * @param {ActionParam.PrimitiveType<"timestamp">} modifiedAt
 * @param {ActionParam.PrimitiveType<"long">} sizeBytes
 * @param {ActionParam.PrimitiveType<"string">} volumeId
 */
export interface indexEntry extends ActionDefinition<indexEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'indexEntry';
    description: 'Records a file found in an active folder of a mounted volume.';
    displayName: 'Index Entry';
    modifiedEntities: {
      Entry: {
        created: true;
        modified: false;
      };
    };
    parameters: indexEntry.ParamsDefinition;
    rid: 'ri.action.index-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'index-entry';

    signatures: indexEntry.Signatures;
  };
  apiName: 'indexEntry';
  type: 'action';
  unsanitizedApiName: 'index-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const indexEntry: indexEntry = {
  apiName: 'indexEntry',
  type: 'action',
  unsanitizedApiName: 'index-entry',
  osdkMetadata: $osdkMetadata,
};
