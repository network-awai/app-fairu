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
    capabilityName: {
      displayName: 'CapabilityName';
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
    grantedScope: {
      displayName: 'GrantedScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantId: {
      displayName: 'GrantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantStatus: {
      displayName: 'GrantStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Sets the grantStatus to 'revoked' and records the revocation timestamp, ensuring no browse-fn can use this capability.
   */
  export interface Params {
    readonly capabilityName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedScope: ActionParam.PrimitiveType<'string'>;

    readonly grantId: ActionParam.PrimitiveType<'string'>;

    readonly grantStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the grantStatus to 'revoked' and records the revocation timestamp, ensuring no browse-fn can use this capability.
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
 * Sets the grantStatus to 'revoked' and records the revocation timestamp, ensuring no browse-fn can use this capability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} capabilityName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grantedScope
 * @param {ActionParam.PrimitiveType<"string">} grantId
 * @param {ActionParam.PrimitiveType<"string">} grantStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeBrowseGrant extends ActionDefinition<revokeBrowseGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeBrowseGrant';
    description: "Sets the grantStatus to 'revoked' and records the revocation timestamp, ensuring no browse-fn can use this capability.";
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
