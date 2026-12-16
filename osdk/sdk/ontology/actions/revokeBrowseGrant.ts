import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeBrowseGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    grantExpiresAt: {
      displayName: 'GrantExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    grantId: {
      displayName: 'GrantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantIssuedAt: {
      displayName: 'GrantIssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    grantRevoked: {
      displayName: 'GrantRevoked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    grantScopePath: {
      displayName: 'GrantScopePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantSessionToken: {
      displayName: 'GrantSessionToken';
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
   * Revokes an active browse capability grant, immediately invalidating the session token and blocking further provider access.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantExpiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly grantId: ActionParam.PrimitiveType<'string'>;

    readonly grantIssuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly grantRevoked: ActionParam.PrimitiveType<'boolean'>;

    readonly grantScopePath: ActionParam.PrimitiveType<'string'>;

    readonly grantSessionToken: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active browse capability grant, immediately invalidating the session token and blocking further provider access.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeBrowseGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeBrowseGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active browse capability grant, immediately invalidating the session token and blocking further provider access.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantExpiresAt]
 * @param {ActionParam.PrimitiveType<"string">} grantId
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantIssuedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} grantRevoked
 * @param {ActionParam.PrimitiveType<"string">} grantScopePath
 * @param {ActionParam.PrimitiveType<"string">} grantSessionToken
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeBrowseGrant extends ActionDefinition<revokeBrowseGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeBrowseGrant';
    description: 'Revokes an active browse capability grant, immediately invalidating the session token and blocking further provider access.';
    displayName: 'Revoke Browse Grant';
    modifiedEntities: {
      BrowseCapabilityGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeBrowseGrant.ParamsDefinition;
    rid: 'ri.action.revoke-browse-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-browse-grant';

    signatures: revokeBrowseGrant.Signatures;
  };
  apiName: 'revokeBrowseGrant';
  type: 'action';
  unsanitizedApiName: 'revoke-browse-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeBrowseGrant: revokeBrowseGrant = {
  apiName: 'revokeBrowseGrant',
  type: 'action',
  unsanitizedApiName: 'revoke-browse-grant',
  osdkMetadata: $osdkMetadata,
};
