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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogDisplayName: {
      displayName: 'CatalogDisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    catalogEgressPermitted: {
      displayName: 'CatalogEgressPermitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    catalogExecutionMode: {
      displayName: 'CatalogExecutionMode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogItemId: {
      displayName: 'CatalogItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    catalogPromotedAt: {
      displayName: 'CatalogPromotedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    catalogSortKey: {
      displayName: 'CatalogSortKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    catalogValidationDigest: {
      displayName: 'CatalogValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Promotes a browse entry into a governed catalog item, computing the validation digest and assigning an execution mode.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogDisplayName: ActionParam.PrimitiveType<'string'>;

    readonly catalogEgressPermitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly catalogExecutionMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogItemId: ActionParam.PrimitiveType<'string'>;

    readonly catalogPromotedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly catalogSortKey: ActionParam.PrimitiveType<'string'>;

    readonly catalogValidationDigest: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a browse entry into a governed catalog item, computing the validation digest and assigning an execution mode.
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
 * Promotes a browse entry into a governed catalog item, computing the validation digest and assigning an execution mode.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} catalogDisplayName
 * @param {ActionParam.PrimitiveType<"boolean">} [catalogEgressPermitted]
 * @param {ActionParam.PrimitiveType<"string">} [catalogExecutionMode]
 * @param {ActionParam.PrimitiveType<"string">} catalogItemId
 * @param {ActionParam.PrimitiveType<"timestamp">} [catalogPromotedAt]
 * @param {ActionParam.PrimitiveType<"string">} catalogSortKey
 * @param {ActionParam.PrimitiveType<"string">} catalogValidationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteEntryToCatalogItem extends ActionDefinition<promoteEntryToCatalogItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteEntryToCatalogItem';
    description: 'Promotes a browse entry into a governed catalog item, computing the validation digest and assigning an execution mode.';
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
