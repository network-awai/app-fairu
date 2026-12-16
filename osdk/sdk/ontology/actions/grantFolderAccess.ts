import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantFolderAccess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessLevel: {
      displayName: 'AccessLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    folderId: {
      displayName: 'FolderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    granteeAppId: {
      displayName: 'GranteeAppId';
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Lets another app on this device read, or read and write, one active folder until the grant expires.
   */
  export interface Params {
    readonly accessLevel: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly folderId: ActionParam.PrimitiveType<'string'>;

    readonly granteeAppId: ActionParam.PrimitiveType<'string'>;

    readonly grantId: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Lets another app on this device read, or read and write, one active folder until the grant expires.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantFolderAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantFolderAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Lets another app on this device read, or read and write, one active folder until the grant expires.
 * @param {ActionParam.PrimitiveType<"string">} accessLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} folderId
 * @param {ActionParam.PrimitiveType<"string">} granteeAppId
 * @param {ActionParam.PrimitiveType<"string">} grantId
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 */
export interface grantFolderAccess extends ActionDefinition<grantFolderAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantFolderAccess';
    description: 'Lets another app on this device read, or read and write, one active folder until the grant expires.';
    displayName: 'Grant Folder Access';
    modifiedEntities: {
      Grant: {
        created: true;
        modified: false;
      };
    };
    parameters: grantFolderAccess.ParamsDefinition;
    rid: 'ri.action.grant-folder-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-folder-access';

    signatures: grantFolderAccess.Signatures;
  };
  apiName: 'grantFolderAccess';
  type: 'action';
  unsanitizedApiName: 'grant-folder-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantFolderAccess: grantFolderAccess = {
  apiName: 'grantFolderAccess',
  type: 'action',
  unsanitizedApiName: 'grant-folder-access',
  osdkMetadata: $osdkMetadata,
};
