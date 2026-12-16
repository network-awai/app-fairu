import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace copyEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    copiedFromEntryId: {
      displayName: 'CopiedFromEntryId';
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
    folderId: {
      displayName: 'FolderId';
      multiplicity: false;
      nullable: false;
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
   * Copies an active entry into an active folder. The copy keeps size, type and content hash and records its source.
   */
  export interface Params {
    readonly copiedFromEntryId: ActionParam.PrimitiveType<'string'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly folderId: ActionParam.PrimitiveType<'string'>;

    readonly volumeId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Copies an active entry into an active folder. The copy keeps size, type and content hash and records its source.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: copyEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<copyEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Copies an active entry into an active folder. The copy keeps size, type and content hash and records its source.
 * @param {ActionParam.PrimitiveType<"string">} copiedFromEntryId
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} folderId
 * @param {ActionParam.PrimitiveType<"string">} volumeId
 */
export interface copyEntry extends ActionDefinition<copyEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'copyEntry';
    description: 'Copies an active entry into an active folder. The copy keeps size, type and content hash and records its source.';
    displayName: 'Copy Entry';
    modifiedEntities: {
      Entry: {
        created: true;
        modified: false;
      };
    };
    parameters: copyEntry.ParamsDefinition;
    rid: 'ri.action.copy-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'copy-entry';

    signatures: copyEntry.Signatures;
  };
  apiName: 'copyEntry';
  type: 'action';
  unsanitizedApiName: 'copy-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const copyEntry: copyEntry = {
  apiName: 'copyEntry',
  type: 'action',
  unsanitizedApiName: 'copy-entry',
  osdkMetadata: $osdkMetadata,
};
