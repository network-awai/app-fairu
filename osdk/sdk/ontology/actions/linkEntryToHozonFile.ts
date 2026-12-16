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

export namespace linkEntryToHozonFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    hozonFileId: {
      displayName: 'HozonFileId';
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
   * Records that the entry's bytes live in an Awai Drive (hozon) File.
   */
  export interface Params {
    readonly hozonFileId: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Entry>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records that the entry's bytes live in an Awai Drive (hozon) File.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkEntryToHozonFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkEntryToHozonFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records that the entry's bytes live in an Awai Drive (hozon) File.
 * @param {ActionParam.PrimitiveType<"string">} hozonFileId
 * @param {ActionParam.ObjectType<Entry>} objectToModifyParameter
 */
export interface linkEntryToHozonFile extends ActionDefinition<linkEntryToHozonFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkEntryToHozonFile';
    description: "Records that the entry's bytes live in an Awai Drive (hozon) File.";
    displayName: 'Link Entry to Awai Drive File';
    modifiedEntities: {
      Entry: {
        created: false;
        modified: true;
      };
    };
    parameters: linkEntryToHozonFile.ParamsDefinition;
    rid: 'ri.action.link-entry-to-hozon-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-entry-to-hozon-file';

    signatures: linkEntryToHozonFile.Signatures;
  };
  apiName: 'linkEntryToHozonFile';
  type: 'action';
  unsanitizedApiName: 'link-entry-to-hozon-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkEntryToHozonFile: linkEntryToHozonFile = {
  apiName: 'linkEntryToHozonFile',
  type: 'action',
  unsanitizedApiName: 'link-entry-to-hozon-file',
  osdkMetadata: $osdkMetadata,
};
