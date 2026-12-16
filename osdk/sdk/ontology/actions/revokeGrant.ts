import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Grant } from '../objects/Grant.js';

export namespace revokeGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    grantState: {
      displayName: 'GrantState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Grant>;
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Revokes an active grant immediately.
   */
  export interface Params {
    readonly grantState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Grant>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active grant immediately.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active grant immediately.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} grantState
 * @param {ActionParam.ObjectType<Grant>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 */
export interface revokeGrant extends ActionDefinition<revokeGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeGrant';
    description: 'Revokes an active grant immediately.';
    displayName: 'Revoke Grant';
    modifiedEntities: {
      Grant: {
        created: false;
        modified: true;
      };
    };
    parameters: revokeGrant.ParamsDefinition;
    rid: 'ri.action.revoke-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-grant';

    signatures: revokeGrant.Signatures;
  };
  apiName: 'revokeGrant';
  type: 'action';
  unsanitizedApiName: 'revoke-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeGrant: revokeGrant = {
  apiName: 'revokeGrant',
  type: 'action',
  unsanitizedApiName: 'revoke-grant',
  osdkMetadata: $osdkMetadata,
};
