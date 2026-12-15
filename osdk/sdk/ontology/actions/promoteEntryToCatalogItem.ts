import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteEntryToCatalogItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    columnWidth: {
      displayName: 'ColumnWidth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayLabel: {
      displayName: 'DisplayLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSelected: {
      displayName: 'IsSelected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    itemId: {
      displayName: 'ItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sortKey: {
      displayName: 'SortKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transforms a BrowseEntry into a CatalogItem by computing sort keys, display labels, and column widths per the app-files.model pipeline.
   */
  export interface Params {
    readonly columnWidth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayLabel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelected: ActionParam.PrimitiveType<'boolean'>;

    readonly itemId: ActionParam.PrimitiveType<'string'>;

    readonly sortKey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transforms a BrowseEntry into a CatalogItem by computing sort keys, display labels, and column widths per the app-files.model pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteEntryToCatalogItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteEntryToCatalogItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transforms a BrowseEntry into a CatalogItem by computing sort keys, display labels, and column widths per the app-files.model pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [columnWidth]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayLabel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSelected
 * @param {ActionParam.PrimitiveType<"string">} itemId
 * @param {ActionParam.PrimitiveType<"string">} sortKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteEntryToCatalogItem extends ActionDefinition<promoteEntryToCatalogItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteEntryToCatalogItem';
    description: 'Transforms a BrowseEntry into a CatalogItem by computing sort keys, display labels, and column widths per the app-files.model pipeline.';
    displayName: 'Promote Entry to Catalog Item';
    modifiedEntities: {
      CatalogItem: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteEntryToCatalogItem.ParamsDefinition;
    rid: 'ri.action.promote-entry-to-catalog-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-entry-to-catalog-item';

    signatures: promoteEntryToCatalogItem.Signatures;
  };
  apiName: 'promoteEntryToCatalogItem';
  type: 'action';
  unsanitizedApiName: 'promote-entry-to-catalog-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteEntryToCatalogItem: promoteEntryToCatalogItem = {
  apiName: 'promoteEntryToCatalogItem',
  type: 'action',
  unsanitizedApiName: 'promote-entry-to-catalog-item',
  osdkMetadata: $osdkMetadata,
};
